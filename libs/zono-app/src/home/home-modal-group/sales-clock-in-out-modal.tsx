import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { getConfigValue } from '@zonofi/common';
import { getCurrentLocation, useAppSelector } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useEffect, useRef } from 'react';
import { StyleProp, StyleSheet, TextStyle, View } from 'react-native';
import Geocoder from 'react-native-geocoding';
import LinearGradient from 'react-native-linear-gradient';
import MapView, { MapPressEvent, Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { SVGS } from '../../assets';
import { BottomSheetModalWrapper, GradientButton, Text } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { useGetCurrentTime, useGetSalesClockIn } from '../../hooks';
import { colors, globalStyles } from '../../styles';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface Props {
  onSuccess?: () => void;
  isClockOutType?: boolean;
  clockInHeadingTxt?: string;
}
// Initialize with map key API
Geocoder.init(getConfigValue('GOOGLE_MAP_API_KEY'));
export const SalesClockInNOutModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const mapRef = useRef(null);

    useEffect(() => {
      return () => {
        mapRef.current = null;
      };
    }, []);

    const { isClockOutType, clockInHeadingTxt = Strings.CONFIRM_CLOCK_IN } =
      props;
    const bottomInsets = useSafeAreaInsets().bottom;

    const onClose = React.useCallback(() => ref?.current?.close(), []);
    const { currentTime } = useGetCurrentTime();
    const onSuccessHandler = React.useCallback(() => {
      // onSuccess?.();
      onClose();
    }, []);

    const { onSalesClockIn, onSalesClockOut, isLoading } = useGetSalesClockIn({
      onSuccess: onSuccessHandler,
      onError: onClose,
    });

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], [bottomInsets]);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    // Redux State
    const currentLocation = useAppSelector(getCurrentLocation);
    // Initial state with a default location
    const [location, setLocation] = React.useState({
      latitude: currentLocation?.lat,
      longitude: currentLocation?.lng,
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

    const handleSubmit = React.useCallback(() => {
      const func = isClockOutType ? onSalesClockOut : onSalesClockIn;
      func({
        lat: location.latitude?.toString() || '',
        lng: location.longitude?.toString() || '',
        address: address,
      });
    }, [isClockOutType, onSalesClockOut, onSalesClockIn, location, address]);

    const actions: {
      icon: JSX.Element;
      title: string;
      val: string;
      isLoading?: boolean;
      valStyle?: StyleProp<TextStyle>;
    }[] = [
      {
        icon: <SVGS.ZotokLocation style={globalStyles.mT8} />,
        title: 'Location',
        isLoading: isAddressLoading,
        val: `${address ? `${address}\n` : ''}Lat & Lon: ${
          location.latitude
        }, ${location.longitude}`,
      },
      {
        icon: <SVGS.TimeWithCalender style={globalStyles.mT16} />,
        title: 'Date & Time',
        isLoading: false,
        val: `${moment().format('dddd, DD MMM YYYY')} - ${formatTime(
          currentTime
        )}`,
        valStyle: [globalStyles.ttHovesMedium14],
      },
    ];

    React.useEffect(() => {
      setIsAddressLoading(true);
      // Reverse geocode to get the address
      Geocoder.from(location.latitude!, location.longitude!)
        .then((json) => {
          const address = json.results[0].formatted_address;
          setAddress(address);
        })
        .catch((error) => console.warn('Error getting address: ', error))
        .finally(() => setIsAddressLoading(false));
    }, [location]);

    React.useEffect(() => {
      if (currentLocation?.lat && currentLocation?.lng) {
        setLocation((prev) => ({
          ...prev,
          latitude: currentLocation.lat,
          longitude: currentLocation.lng,
        }));
      }
    }, [currentLocation]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        bottomInset={bottomInsets}
        onBackdropPress={onClose}
        onDismiss={onClose}
        handleIndicatorStyle={[
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <BottomSheetView
          style={[globalStyles.flex1, globalStyles.pH20]}
          onLayout={handleContentLayout}
        >
          <Text
            style={[
              globalStyles.alignSelfCenter,
              globalStyles.pB16,
              globalStyles.textAlignCenter,
              globalStyles.ttHovesDemiBold20,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {isClockOutType ? Strings.CONFIRM_CLOCK_OUT : clockInHeadingTxt}
          </Text>
          <View
            style={[
              styles.container,
              {
                overflow: 'hidden',
              },
            ]}
          >
            <MapView
              ref={mapRef}
              style={styles.map}
              onPress={handleMapPress} // Capture map click
              initialRegion={location}
              showsUserLocation={true}
            >
              <Marker
                coordinate={{
                  latitude: location.latitude,
                  longitude: location.longitude,
                }}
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
            {actions.map((item, key) => (
              <View
                key={key}
                style={[globalStyles.flexRow, globalStyles.gap12]}
              >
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
                  {item?.isLoading ? (
                    <ShimmerView
                      height={ACTUAL_HEIGHT * 0.05}
                      width={ACTUAL_WIDTH * 0.8}
                      visible={false}
                      shimmerStyle={[globalStyles.borderRd6]}
                    />
                  ) : (
                    <Text
                      // numberOfLines={3}
                      ellipsizeMode="tail"
                      style={[
                        globalStyles.ttHovesRegular14,
                        {
                          maxWidth: ACTUAL_WIDTH * 0.8,
                          color: colors['lightTheme'].black,
                        },
                        item.valStyle,
                      ]}
                    >
                      {item.val}
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>
          <View
            style={[globalStyles.gap4, globalStyles.mT32, globalStyles.mB16]}
          >
            <GradientButton
              onPress={handleSubmit}
              isLoading={isLoading}
              text={
                isClockOutType ? Strings.YES_CLOCK_OUT : Strings.YES_CLOCK_IN
              }
              disabled={isLoading}
              gradientColor={Array(2).fill(colors['lightTheme'].black)}
              containerStyle={[
                globalStyles.alignItemsCenter,
                globalStyles.borderRd10,
                globalStyles.pV16,
              ]}
            />
            <GradientButton
              onPress={onClose}
              text={Strings.CANCEL}
              textStyle={[
                globalStyles.ttHovesDemiBold16,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
              disabled={isLoading}
              gradientColor={Array(2).fill(colors['lightTheme'].white)}
              containerStyle={[
                globalStyles.alignItemsCenter,
                globalStyles.borderRd10,
                globalStyles.pV16,
              ]}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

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

// Function to format time as HH : MM : SS AM/PM
const formatTime = (date: Date) => {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const isAM = hours < 12;

  // Convert to 12-hour format
  hours = hours % 12 || 12; // Convert 0 to 12 for midnight

  // Pad minutes and seconds with leading zeros if necessary
  const minutesPadded = minutes < 10 ? `0${minutes}` : minutes;
  const secondsPadded = seconds < 10 ? `0${seconds}` : seconds;
  const hoursPadded = hours < 10 ? `0${hours}` : hours;

  const amPm = isAM ? 'AM' : 'PM';
  return `${hoursPadded} : ${minutesPadded} : ${secondsPadded} ${amPm}`;
};
