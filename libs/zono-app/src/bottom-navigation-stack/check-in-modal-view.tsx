import { BottomSheetView } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import {
  CheckinCustomer,
  CheckinLocation,
  dispatch,
  getCheckinCustomer,
  getCheckinLocation,
  getUserData,
  getWorkspaceId,
  updateTodayVisitedCustomerIds,
  useAppSelector,
  useRecordVisitMutation,
} from '@zonofi/seller-rtk-store';
import { camelCase, isUndefined, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import { Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import MapView, { MapPressEvent, Marker } from 'react-native-maps';
import PagerView from 'react-native-pager-view';
import { SVGS } from '../assets';
import { GradientButton, Text } from '../common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { colors, globalStyles } from '../styles';
import { CheckinModalType } from '../types';
import Geocoder from 'react-native-geocoding';
import { getConfigValue } from '@zonofi/common';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

// Initialize with map key API
Geocoder.init(getConfigValue('GOOGLE_MAP_API_KEY'));
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface CheckInModalViewProps {
  handleContentLayout: ({
    nativeEvent: {
      layout: { height },
    },
  }: {
    nativeEvent: {
      layout: {
        height: number;
      };
    };
  }) => void;
  close?: () => void;
  type?: CheckinModalType;
}

export const CheckInModalView: React.FC<CheckInModalViewProps> = ({
  handleContentLayout,
  close,
  type = CheckinModalType.HOME_SCREEN,
}) => {
  const navigation = useNavigation();

  const [post, response] = useRecordVisitMutation();

  const pagerViewRef = React.useRef<PagerView>();
  const userDetails = useAppSelector(getUserData);
  const checkinCustomer = useAppSelector(getCheckinCustomer);
  const checkinLocation = useAppSelector(getCheckinLocation);
  const workspaceId = useAppSelector(getWorkspaceId);

  const onCheckin = (lat: number, lng: number) => {
    post({
      body: {
        teamMemberId: userDetails.inviteId || '',
        customer_Id: checkinCustomer?.id || 's',
        lat: lat?.toString(),
        lng: lng?.toString(),
        visitedDateTime: moment().toISOString(),
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  React.useEffect(() => {
    if (response.isSuccess) {
      pagerViewRef?.current?.setPage(1);
      dispatch(
        updateTodayVisitedCustomerIds({
          append: true,
          payload: [checkinCustomer?.id],
        })
      );
    } else if (response?.isError) {
      // @ts-ignore
      if (response.error?.data?.subCode === Strings.DUPLICATE_CHECKIN) {
        dispatch(
          updateVisitedCustomers({
            userId: userDetails.inviteId,
            customerId: checkinCustomer?.id,
            lat: '',
            lng: '',
            visitedDateTime: '',
            id: userDetails.id,
            createdDate: '',
            updatedDate: '',
          })
        );
      }
      pagerViewRef?.current?.setPage(2);
    }
  }, [response]);

  return (
    <BottomSheetView
      style={[globalStyles.flex1]}
      onLayout={handleContentLayout}
    >
      <PagerView
        ref={pagerViewRef}
        initialPage={0}
        scrollEnabled={false}
        style={[{ width: '100%', height: ACTUAL_HEIGHT * 0.79 }]}
        useNext
      >
        <RequestCheckInView
          key={1}
          onCheckin={onCheckin}
          checkinCustomer={checkinCustomer}
          isLoading={response?.isLoading}
          checkinLocation={checkinLocation}
          close={close}
        />
        <SuccessfullCheckinView
          key={2}
          checkinCustomer={checkinCustomer}
          visitedDateTime={response?.data?.visitedDateTime}
          lat={response?.data?.lat || ''}
          lng={response?.data?.lng || ''}
          closeModal={() => {
            close?.();
            type === CheckinModalType.CUTOMER_SCREEN &&
              navigation.navigate(
                // @ts-ignore
                ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETAILS_SCREEN
              );
          }}
        />
        <ErrorCheckInView
          key={3}
          error={response.error}
          closeModal={() => {
            close?.();
            type === CheckinModalType.CUTOMER_SCREEN &&
              navigation.navigate(
                // @ts-ignore
                ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETAILS_SCREEN
              );
          }}
        />
      </PagerView>
    </BottomSheetView>
  );
};

function formatDateTime(visitedDateTime) {
  if (!moment.utc(visitedDateTime).isValid()) {
    return 'Invalid date and time'; // Or handle differently
  }

  const utcDateTime = moment.utc(visitedDateTime);
  const localDateTime = utcDateTime.local(); // Convert to user's locale if needed

  return `${localDateTime.format('MMMM Do YYYY')} at ${localDateTime.format(
    'h:mm A'
  )}`;
}

interface RequestCheckInViewProps {
  onCheckin: (lat: number, lng: number) => void;
  checkinCustomer: CheckinCustomer;
  checkinLocation: CheckinLocation;
  isLoading?: boolean;
  close?: () => void;
}

const RequestCheckInView: React.FC<RequestCheckInViewProps> = ({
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

interface SuccessfullCheckinViewProps {
  visitedDateTime: string;
  checkinCustomer: CheckinCustomer;
  closeModal: () => void;
  lat: string;
  lng: string;
}

const SuccessfullCheckinView: React.FC<SuccessfullCheckinViewProps> = ({
  visitedDateTime,
  checkinCustomer,
  closeModal,
  lat,
  lng,
}) => {
  const onPressLocation = () => {
    if (lat && lng) {
      Linking.openURL(`https://www.google.com/maps?q=loc:${lat}+${lng}`);
    }
  };
  return (
    <View
      style={[
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.flex1,
        globalStyles.pH12,
      ]}
    >
      <SVGS.SuccessCheckIn />
      <Text
        style={[
          globalStyles.ttHovesBold20,
          globalStyles.pT20,
          { color: colors['lightTheme'].cashyGreen },
        ]}
      >
        {Strings.CHECKED_IN}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.flexWrap,
          { color: colors['lightTheme'].textPrimaryGrey },
        ]}
      >
        {formatDateTime(visitedDateTime)}
      </Text>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            globalStyles.flexWrap,
            globalStyles.pT12,
            {
              color: colors['lightTheme'].textPrimaryGrey,
            },
          ]}
        >
          {Strings.COMPLETED_CHECKIN_TXT}
        </Text>

        <View
          style={[globalStyles.flexColAlFlexStartJcCenter, globalStyles.pT14]}
        >
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <SVGS.ShopLocation />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.pL8,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {checkinCustomer?.name || ''}
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <Icon
              name="map-pin"
              type="feather"
              style={[globalStyles.pV10]}
              color={colors['lightTheme'].textPrimaryGrey}
            />
            <TouchableOpacity onPress={onPressLocation}>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.pV10,
                  globalStyles.pL8,
                  globalStyles.textUnderline,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {lat && lng
                  ? `${Number(lat).toFixed(4)}, ${Number(lat).toFixed(4)}`
                  : ''}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <GradientButton
        onPress={closeModal}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd6,
          globalStyles.pV16,
          globalStyles.mH16,
          globalStyles.mT30,
        ]}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Done"
      />
    </View>
  );
};

interface ErrorCheckInViewProps {
  closeModal: () => void;
  error: any;
}

const ErrorCheckInView: React.FC<ErrorCheckInViewProps> = ({
  closeModal,
  error,
}) => {
  const defaultErrorMessage =
    "Uh Oh, Checkin didn't happen. There seems to be an issue at our end.";
  const duplicateCheckinMessage = 'Duplicate Check-in!';
  return (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      {error?.data?.subCode !== Strings.DUPLICATE_CHECKIN && (
        <Text style={[{ fontSize: 60 }, globalStyles.mB8, globalStyles.mT30]}>
          😔
        </Text>
      )}
      <Text
        style={[
          globalStyles.ttHovesMedium18,
          globalStyles.flexWrap,
          globalStyles.pH20,
          globalStyles.textAlignCenter,
          {
            color: colors['lightTheme'].textPrimaryGrey,
          },
        ]}
      >
        {error?.data.subCode === Strings.DUPLICATE_CHECKIN
          ? duplicateCheckinMessage
          : defaultErrorMessage}
      </Text>

      <GradientButton
        onPress={closeModal}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd6,
          globalStyles.pV16,
          globalStyles.mH16,
          globalStyles.mT30,
        ]}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Done"
      />
    </View>
  );
};
