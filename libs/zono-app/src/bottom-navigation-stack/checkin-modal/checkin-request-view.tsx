import { CheckinCustomer, CurrentLocation } from '@zonofi/seller-rtk-store';
import React from 'react';
import MapView, { MapPressEvent } from 'react-native-maps';
import { SVGS } from '../../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { camelCase, isUndefined, startCase } from 'lodash';
import { colors, globalStyles } from '../../styles';
import moment from 'moment';
import { View } from 'react-native';
import { GradientButton, Text } from '../../common';
import { Marker } from 'react-native-svg';
import { TouchableOpacity } from 'react-native';
import { StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import Geocoder from 'react-native-geocoding';
import { Strings } from '../../locales';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface CheckInRequestViewProps {
  onCheckin: (lat: number, lng: number) => void;
  checkinCustomer: CheckinCustomer;
  checkinLocation: CurrentLocation;
  isLoading?: boolean;
  close?: () => void;
}

export const CheckInRequestView: React.FC<CheckInRequestViewProps> = ({
  onCheckin,
  checkinCustomer,
  checkinLocation,
  isLoading,
  close,
}) => {
  // Initial state with a default location
  const [location, setLocation] = React.useState({
    latitude: checkinLocation?.lat,
    longitude: checkinLocation?.lng,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [address, setAddress] = React.useState<string>('');
  const [isAddressLoading, setIsAddressLoading] =
    React.useState<boolean>(false);
  // Function to handle map clicks
  const handleMapPress = (event: MapPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setLocation({
      ...location,
      latitude,
      longitude,
    });
  };
  const isAddressPresent =
    !!checkinCustomer?.physicalAddress?.address1 ||
    !!checkinCustomer?.physicalAddress?.address2;

  const customerInfo: {
    icon: JSX.Element;
    title: string;
    val1?: string;
    val2?: string;
    isVal2Loading?: boolean;
  }[] = [
    {
      icon: <SVGS.MarketGrey style={globalStyles.mT24} />,
      title: Strings.CUSTOMER,
      val1: checkinCustomer?.name || '',
      ...(isAddressPresent
        ? {
            val2: startCase(
              camelCase(
                Object.values(checkinCustomer?.physicalAddress || '').join(' ')
              )
            ),
          }
        : {}),
    },
    {
      icon: <SVGS.ZotokLocation style={globalStyles.mT8} />,
      title: 'Location',
      isVal2Loading: isAddressLoading,
      val2: `${address}\nLat & Lon: ${location.latitude}, ${location.longitude}`,
    },
    {
      icon: <SVGS.TimeWithCalender style={globalStyles.mT16} />,
      title: 'Date & Time',
      val2: `${moment().format('dddd, DD MMM YYYY - hh:mm:ss A')}`,
    },
  ];

  React.useEffect(() => {
    setLocation((prev) => ({
      ...prev,
      latitude: checkinLocation?.lat,
      longitude: checkinLocation?.lng,
    }));
  }, [checkinLocation]);

  React.useEffect(() => {
    setIsAddressLoading(true);
    // Reverse geocode to get the address
    Geocoder.from(location.latitude, location.longitude)
      .then((json) => {
        const address = json.results[0].formatted_address;
        setAddress(address);
      })
      .catch((error) => console.warn('Error getting address: ', error))
      .finally(() => setIsAddressLoading(false));
  }, [location]);

  return (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      <View
        style={[globalStyles.flexColAlCenterJcFlexStart, globalStyles.flex1]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold20,
            globalStyles.mB8,
            globalStyles.mT10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.CHECKIN}
        </Text>
      </View>
      <View
        style={[
          styles.container,
          {
            overflow: 'hidden',
          },
        ]}
      >
        <MapView
          style={styles.map}
          onPress={handleMapPress} // Capture map click
          initialRegion={location}
          showsUserLocation={true}
          // onRegionChangeComplete={(region) => setLocation(region)}
        >
          <Marker
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            // draggable={true} // Enable dragging for the marker
            // onDragEnd={handleMapPress} // Capture new location on drag end
          />
        </MapView>
      </View>
      <View
        style={[
          globalStyles.alignSelfFlexStart,
          globalStyles.mT20,
          globalStyles.mH16,
          globalStyles.gap20,
        ]}
      >
        {customerInfo.map((item, key) => (
          <View key={key} style={[globalStyles.flexRow, globalStyles.gap12]}>
            {item.icon}
            <View style={globalStyles.gap4}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    maxWidth: ACTUAL_WIDTH * 0.8,
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {item.title}
              </Text>
              {!!item.val1 && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    {
                      maxWidth: ACTUAL_WIDTH * 0.8,
                      color: colors['lightTheme'].primaryTextBlack,
                    },
                  ]}
                >
                  {item.val1}
                </Text>
              )}
              {!!item.val2 &&
                (!isUndefined(item?.isVal2Loading) && item?.isVal2Loading ? (
                  <ShimmerView
                    height={ACTUAL_HEIGHT * 0.05}
                    width={ACTUAL_WIDTH * 0.8}
                    visible={false}
                    shimmerStyle={[globalStyles.borderRd6]}
                  />
                ) : (
                  <Text
                    numberOfLines={3}
                    ellipsizeMode="tail"
                    style={[
                      globalStyles.ttHovesRegular14,
                      {
                        maxWidth: ACTUAL_WIDTH * 0.8,
                        color: colors['lightTheme'].primaryTextBlack,
                      },
                    ]}
                  >
                    {item.val2}
                  </Text>
                ))}
            </View>
          </View>
        ))}
      </View>
      <GradientButton
        onPress={() => {
          onCheckin(location.latitude, location.longitude);
        }}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd6,
          globalStyles.pV16,
          globalStyles.mH16,
          globalStyles.mT30,
        ]}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Yes, Check-in"
        isLoading={isLoading}
      />

      <TouchableOpacity onPress={close} style={[globalStyles.mV20]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.CANCEL}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: ACTUAL_HEIGHT * 0.28,
    width: ACTUAL_WIDTH * 0.9,
    ...globalStyles.borderRd16,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
