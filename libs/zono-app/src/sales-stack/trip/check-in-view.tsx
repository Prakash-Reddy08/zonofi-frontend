import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
  ImageURISource,
  BackHandler,
} from 'react-native';
import { colors, globalStyles } from '../../styles';
import BottomSheet, {
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import MapView, { Circle, Marker } from 'react-native-maps';
import {
  dispatch,
  ErrorVariants,
  getCurrentLocation,
  getFieldAutomationConfig,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  updateUnreadMessageCount,
  useAppSelector,
  useLazySearchCustomerQuery,
  useTripCheckinMutation,
  updateOngoingTrip,
  getCurrentChannel,
  getCurrentTripId,
} from '@zonofi/seller-rtk-store';
import { PNGS, SVGS } from '../../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import moment from 'moment';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { GradientButton } from '../../common';
import { formatAddress, getHaversineDistance } from '../../helpers';
import Geocoder from 'react-native-geocoding';
import { getCurrentBeat } from '@zonofi/seller-rtk-store/beat-plans/slice';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface CheckInViewProps {
  onGoBack: () => void;
  handleCheckinSuccess: () => void;
}

interface Info {
  icon: JSX.Element;
  title: string;
  val: string;
  isLoading?: boolean;
}

const getLatLngTxt = (lat: number | string, lng: number | string) => {
  if (lat && lng) return `Lat & Long: ${lat}, ${lng}`;
  return '';
};

export const CheckInView: React.FC<CheckInViewProps> = ({
  onGoBack,
  handleCheckinSuccess,
}) => {
  const watchId = React.useRef<number>(null);
  // bottom sheet
  const bottomSheetRef = React.useRef<BottomSheet>(null);
  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  const containerStyle: StyleProp<ViewStyle> = React.useMemo(() => {
    return {
      bottom: animatedContentHeight.value,
      overflow: 'hidden',
    };
  }, [animatedContentHeight.value]);

  const userData = getUserData(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id || '';
  const checkinLocation = useAppSelector(getCurrentLocation);
  const tripId = useAppSelector(getCurrentTripId);
  const { geoFencingRadius, enableGeoTagging } = useAppSelector(
    getFieldAutomationConfig
  );
  const { beatPlanScheduleCustomerId, beatPlanScheduleRouteId } =
    useAppSelector(getCurrentBeat);
  const [checkin, checkinResponse] = useTripCheckinMutation();
  const [fetchCustomerDetails, customerDetailsResponse] =
    useLazySearchCustomerQuery();

  const [customerLocation, setCustomerLocation] = React.useState({
    latitude: 0,
    longitude: 0,
    address: '',
  });

  // Initial state with a default salesmanLocation
  const [salesmanLocation, setSalesmanLocation] = React.useState({
    latitude: checkinLocation?.lat || 0,
    longitude: checkinLocation?.lng || 0,
  });
  const [salesmanAddress, setSalesmanAddress] = React.useState({
    address: '',
    pincode: '',
    isLoading: false,
  });
  const [salesmanDistance, setSalesmanDistance] =
    React.useState<number>(geoFencingRadius);

  const isSalesManPermittedToCheckin = React.useMemo(
    () => !enableGeoTagging || salesmanDistance <= geoFencingRadius,
    [geoFencingRadius, salesmanDistance, enableGeoTagging]
  );

  const info: Info[] = [
    {
      icon: <SVGS.ZotokLocation />,
      title: Strings.BUYER_LOCATION,
      isLoading:
        customerDetailsResponse.isUninitialized ||
        customerDetailsResponse.isLoading ||
        customerDetailsResponse.isFetching,
      val:
        customerLocation.latitude !== 0 && customerLocation.longitude !== 0
          ? `${
              customerLocation?.address ? `${customerLocation?.address}\n` : ''
            }${getLatLngTxt(
              customerLocation.latitude,
              customerLocation.longitude
            )}`
          : customerLocation?.address
          ? `${customerLocation?.address}\n`
          : '-',
    },
    {
      icon: <SVGS.CurrentLocationIcon />,
      title: Strings.YOUR_LOCATION,
      isLoading: salesmanAddress?.isLoading,
      val: `${
        salesmanAddress?.address ? `${salesmanAddress?.address}\n` : ''
      }${getLatLngTxt(
        salesmanLocation?.latitude,
        salesmanLocation?.longitude
      )}`,
    },
    {
      icon: (
        <SVGS.TimeWithCalender
          // @ts-ignore
          style={globalStyles.mT16}
        />
      ),
      title: 'Date & Time',
      val: `${moment().format('dddd, DD MMM YYYY - hh:mm:ss A')}`,
    },
  ];
  // 17.432576,78.3515648
  React.useEffect(() => {
    setSalesmanLocation((prev) => ({
      ...prev,
      latitude: checkinLocation?.lat || 17.4215689,
      longitude: checkinLocation?.lng || 78.3480865,
    }));
  }, [checkinLocation]);

  const onCheckin = () => {
    checkin({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        teamMemberId: userData.inviteId || '',
        customer_Id: channel?.customerId || '',
        checkInLocation: {
          lat: salesmanLocation?.latitude.toString(),
          lng: salesmanLocation?.longitude.toString(),
          address: salesmanAddress.address,
          pincode: salesmanAddress.pincode,
        },
        tripId: tripId || '',
        beatPlanScheduleCustomerId,
        beatPlanScheduleRouteId,
      },
    });
  };

  React.useEffect(() => {
    fetchCustomerDetails({
      workspaceId: workspaceId,
      inviteId: channel?.customerId || '',
      includeCFA: false,
      includeInactive: false,
      isNoCache: true,
    });
  }, []);

  React.useEffect(() => {
    if (
      customerDetailsResponse.isSuccess &&
      customerDetailsResponse.data?.location?.lat &&
      customerDetailsResponse.data?.location?.lng
    ) {
      setCustomerLocation((prev) => ({
        ...prev,
        latitude: customerDetailsResponse.data?.location?.lat,
        longitude: customerDetailsResponse.data?.location?.lng,
        address: formatAddress(customerDetailsResponse.data?.physicalAddress),
      }));
    }
  }, [customerDetailsResponse]);

  React.useEffect(() => {
    setSalesmanAddress((prev) => ({ ...prev, isLoading: true }));
    // Reverse geocode to get the address
    Geocoder.from(salesmanLocation.latitude, salesmanLocation.longitude)
      .then((json) => {
        const address = json.results[0].formatted_address;
        const pincode =
          json.results[0].address_components.find((x) =>
            x.types.includes('postal_code')
          )?.short_name || '';
        setSalesmanAddress((prev) => ({ ...prev, address, pincode }));
      })
      .catch((error) => console.warn('Error getting address: ', error))
      .finally(() =>
        setSalesmanAddress((prev) => ({ ...prev, isLoading: false }))
      );
  }, [salesmanLocation]);

  React.useEffect(() => {
    // Calculate the distance between the user's location and the target salesmanLocation.
    const distance = getHaversineDistance(
      customerLocation.latitude,
      customerLocation.longitude,
      salesmanLocation.latitude,
      salesmanLocation.longitude
    );
    setSalesmanDistance(distance);
  }, [salesmanLocation, customerLocation]);

  const startWatchingPosition = () => {
    watchId.current = navigator.geolocation?.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setSalesmanLocation((prev) => ({
          ...prev,
          latitude,
          longitude,
        }));
      },
      (error) => {
        console.error(error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 10, // Update only when the user has moved at least 10 meters
        timeout: 20000,
        maximumAge: 1000,
      }
    );
  };

  React.useEffect(() => {
    startWatchingPosition();
    return () => {
      if (watchId.current !== null) {
        navigator.geolocation?.clearWatch(watchId.current);
      }
    };
  }, []);

  React.useEffect(() => {
    if (checkinResponse.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.CHECK_IN_SUCCESS,
          responseStatus: '',
          type: ErrorVariants.SUCCESS,
        })
      );
      dispatch(
        updateOngoingTrip({
          visitId: checkinResponse.data?.id,
          activeCustomer: {
            id: checkinResponse.data?.customerId,
            name: channel?.channelName || '',
          },
        })
      );
      dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));
      setTimeout(() => handleCheckinSuccess(), 1000);
    }
    if (checkinResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message:
            checkinResponse.error?.data?.message?.message ||
            Strings.CHECK_IN_ERROR,
          responseStatus: '',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [checkinResponse, channelId]);

  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onGoBack();
        return true;
      }
    );
    return () => backHandler.remove();
  }, []);

  return (
    <>
      <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
        <View style={[styles.container, containerStyle]}>
          <MapView
            style={styles.map}
            region={{
              latitude:
                customerLocation.latitude !== 0
                  ? customerLocation.latitude
                  : salesmanLocation.latitude,
              longitude:
                customerLocation.longitude !== 0
                  ? customerLocation.longitude
                  : salesmanLocation.longitude,
              latitudeDelta: 0.015,
              longitudeDelta: 0.015,
            }}
          >
            <Marker
              coordinate={{
                latitude: salesmanLocation.latitude,
                longitude: salesmanLocation.longitude,
              }}
              icon={PNGS.CurrentLocation as ImageURISource}
              title={Strings.YOUR_LOCATION}
            />
            <Marker
              coordinate={{
                latitude: customerLocation.latitude,
                longitude: customerLocation.longitude,
              }}
              icon={PNGS.ZotokLocation as ImageURISource}
            />
            <Circle
              center={{
                latitude: customerLocation.latitude,
                longitude: customerLocation.longitude,
              }}
              radius={geoFencingRadius}
              strokeColor={
                colors['lightTheme'][
                  isSalesManPermittedToCheckin ? 'checkGreen' : 'red70Opacity'
                ]
              }
              fillColor={
                colors['lightTheme'][
                  isSalesManPermittedToCheckin ? 'limeGreen12' : 'red10'
                ]
              } // Fill color
            />
          </MapView>
        </View>
      </View>
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        snapPoints={animatedSnapPoints}
        enablePanDownToClose={false}
        handleIndicatorStyle={[
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <View onLayout={handleContentLayout}>
          <View
            style={[
              globalStyles.alignSelfFlexStart,
              globalStyles.mH16,
              globalStyles.gap20,
            ]}
          >
            {info.map((item, key) => (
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
                  {!!item.val &&
                    (item?.isLoading ? (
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
                            color: colors['lightTheme'].black,
                          },
                        ]}
                      >
                        {item.val}
                      </Text>
                    ))}
                </View>
              </View>
            ))}
          </View>
          <GradientButton
            onPress={onCheckin}
            isLoading={checkinResponse.isLoading}
            disabled={checkinResponse.isLoading}
            containerStyle={[
              globalStyles.alignItemsCenter,
              globalStyles.borderRd12,
              globalStyles.pV16,
              globalStyles.mH16,
              globalStyles.mT30,
              globalStyles.mB8,
            ]}
            gradientColor={Array(2).fill(
              colors['lightTheme'][
                checkinResponse.isLoading ? 'grey' : colors['lightTheme'].black
              ]
            )}
            text={Strings.YES_CHECK_IN}
          />
        </View>
      </BottomSheet>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
