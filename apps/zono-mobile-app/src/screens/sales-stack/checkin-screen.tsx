import BottomSheet, {
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  dispatch,
  ErrorVariants,
  getCheckinCustomer,
  getCurrentLocation,
  getFieldAutomationConfig,
  getUserData,
  getWorkspaceId,
  showToast,
  updateCurrentTrip,
  updateTodayVisitedCustomerIds,
  useAppSelector,
  useTripCheckinMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  colors,
  getHaversineDistance,
  globalStyles,
  GradientButton,
  PNGS,
  SalesStackNavProps,
  Strings,
  SVGS,
  Text,
  TopHeader,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Geocoder from 'react-native-geocoding';
import LinearGradient from 'react-native-linear-gradient';
import MapView, { Circle, Marker } from 'react-native-maps';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface Info {
  icon: JSX.Element;
  title: string;
  val: string;
  isLoading?: boolean;
}

export const CheckinScreen: React.FC<SalesStackNavProps<'CheckinScreen'>> = ({
  navigation,
  route,
}) => {
  // Using a ref to keep track of the watch ID so that we can clear it on unmount
  const watchId = React.useRef<number>(null);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const checkinCustomer = useAppSelector(getCheckinCustomer);
  const checkinLocation = useAppSelector(getCurrentLocation);
  const { geoFencingRadius, enableGeoTagging } = useAppSelector(
    getFieldAutomationConfig
  );
  const [salesmanLocation, setSalesmanLocation] = React.useState({
    // 17.4201543,78.3455879
    latitude: 17.4201543,
    longitude: 78.3455879,
  });

  const [salesmanDistance, setSalesmanDistance] =
    React.useState<number>(geoFencingRadius);
  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  // Initial state with a default location
  const [location, setLocation] = React.useState({
    latitude: checkinLocation?.lat || 17.4215689,
    longitude: checkinLocation?.lng || 78.3480865,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [address, setAddress] = React.useState<string>('');
  const [isBuyerAddressLoading, setIsBuyerAddresLoading] =
    React.useState<boolean>(false);

  //api
  const [checkin, checkinResponse] = useTripCheckinMutation();
  const isSalesManPermittedToCheckin = React.useMemo(
    () => !enableGeoTagging || salesmanDistance <= geoFencingRadius,
    [geoFencingRadius, salesmanDistance, enableGeoTagging]
  );

  // bottom sheet
  const bottomSheetRef = React.useRef<BottomSheet>(null);
  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  const onCheckin = (lat: number, lng: number) => {
    checkin({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        teamMemberId: userData.inviteId || '',
        customer_Id: checkinCustomer?.id || '',
        checkInLocation: {
          lat: location.latitude.toString(),
          lng: location.longitude.toString(),
          address: 'ABC',
          pincode: '123445',
        },
      },
    });
  };

  const info: Info[] = [
    {
      icon: <SVGS.ZotokLocation />,
      title: 'Buyer Location',
      isLoading: isBuyerAddressLoading,
      val: `${address ? `${address}\n` : ''}Lat & Lon: ${location.latitude}, ${
        location.longitude
      }`,
    },
    {
      icon: <SVGS.CurrentLocationIcon />,
      title: 'Your Location',
      val: `Lat & Lon: ${salesmanLocation.latitude}, ${salesmanLocation.longitude}`,
    },
    {
      icon: <SVGS.TimeWithCalender style={globalStyles.mT16} />,
      title: 'Date & Time',
      val: `${moment().format('dddd, DD MMM YYYY - hh:mm:ss A')}`,
    },
  ];

  React.useEffect(() => {
    setLocation((prev) => ({
      ...prev,
      latitude: checkinLocation?.lat || 17.4215689,
      longitude: checkinLocation?.lng || 78.3480865,
    }));
  }, [checkinLocation]);

  React.useEffect(() => {
    startWatchingPosition();
    return () => {
      if (watchId.current !== null) {
        navigator.geolocation?.clearWatch(watchId.current);
      }
    };
  }, []);

  React.useEffect(() => {
    // Calculate the distance between the user's location and the target location.
    const distance = getHaversineDistance(
      location.latitude,
      location.longitude,
      salesmanLocation.latitude,
      salesmanLocation.longitude
    );
    setSalesmanDistance(distance);
  }, [location, salesmanLocation]);

  React.useEffect(() => {
    setIsBuyerAddresLoading(true);
    // Reverse geocode to get the address
    Geocoder.from(location.latitude, location.longitude)
      .then((json) => {
        const address = json.results[0].formatted_address;
        setAddress(address);
      })
      .catch((error) => console.warn('Error getting address: ', error))
      .finally(() => setIsBuyerAddresLoading(false));
  }, [location]);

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
        updateTodayVisitedCustomerIds({
          payload: [checkinCustomer?.id],
        })
      );
      dispatch(updateCurrentTrip({ visitId: checkinResponse.data?.id }));
      setTimeout(
        () =>
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
            screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
          }),
        400
      );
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
  }, [checkinResponse, checkinCustomer?.id]);

  const startWatchingPosition = () => {
    watchId.current = navigator.geolocation?.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation((prev) => ({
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
  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.CHECKIN}
        onCrossPress={handleGoBack}
        subHeaderText={checkinCustomer?.name || 'N/A'}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
      />
      <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
        <View
          style={[
            styles.container,
            {
              bottom: animatedContentHeight.value,
              overflow: 'hidden',
            },
          ]}
        >
          <MapView
            style={styles.map}
            initialRegion={{
              ...salesmanLocation,
              latitudeDelta: 0.015,
              longitudeDelta: 0.015,
            }}
          >
            <Marker
              coordinate={{
                latitude: location.latitude,
                longitude: location.longitude,
              }}
              icon={PNGS.CurrentLocation}
              title="Your location"
            />

            <Marker coordinate={salesmanLocation} icon={PNGS.ZotokLocation} />
            <Circle
              center={salesmanLocation}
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
        enableDynamicSizing={true}
        handleIndicatorStyle={[
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <BottomSheetView onLayout={handleContentLayout}>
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
            onPress={() => {
              onCheckin(location.latitude, location.longitude);
            }}
            isLoading={checkinResponse.isLoading}
            disabled={checkinResponse.isLoading}
            containerStyle={[
              globalStyles.alignItemsCenter,
              globalStyles.borderRd12,
              globalStyles.pV16,
              globalStyles.mH16,
              globalStyles.mT30,
            ]}
            gradientColor={Array(2).fill(
              colors['lightTheme'][
                isSalesManPermittedToCheckin ? 'black' : 'grey'
              ]
            )}
            text="Yes, Check-in"
          />
        </BottomSheetView>
      </BottomSheet>
    </View>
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
