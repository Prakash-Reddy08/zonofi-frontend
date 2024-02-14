import React from 'react';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import {
  Text,
  View,
  Animated as RNAnimated,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  CheckInsView,
  OrdersView,
  Route,
  SceneMap,
  Strings,
  TabView,
  TrackPOView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { getTabsCurrentIndex, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { BlurView } from '@react-native-community/blur';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
const AnimatedBlurView = RNAnimated.createAnimatedComponent(BlurView);
const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
export const DayBookScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'DayBookScreen'>
> = ({ navigation, route }) => {
  // const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  // const ordersScreenSearchFilterBottomSheetModalRef =
  //   React.useRef<BottomSheetModal>(null);

  // // callbacks
  // const handlePresentModalPress = React.useCallback(() => {
  //   bottomSheetModalRef.current?.present();
  // }, []);

  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().toString(),
  });

  console.log(JSON.stringify(dateRange), 'ADAFETW');

  const [openDateRange, setOpenDateRange] = React.useState(false);

  const { top } = useSafeAreaInsets();
  // const frame = useSafeAreaFrame();
  // const headerHeight = getDefaultHeaderHeight(frame, false, top);
  const [headerHeight, setHeaderHeight] = React.useState(0);
  const headerTransparentOnScroll = new RNAnimated.Value(0);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  // useFocusEffect(
  //   useCallback(() => {
  //     return () => {
  //       dispatch(clearAppliedFilter());
  //       dispatch(updateSearchKey(''));
  //     };
  //   }, [])
  // );

  const navigateToOrderDetails = (id: number) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const navigateToPODetails = (id: string) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
      params: { id: id },
    });
  };
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  const FirstRoute = (props) => (
    <OrdersView
      paddingTop={props?.absoluteHeaderHeight}
      navigate={navigateToOrderDetails}
      dateRange={dateRange}
    />
  );

  const SecondRoute = (props) => (
    // <TrackPOView navigate={navigateToPODetails} dateRange={dateRange} />
    <CheckInsView
      navigate={(id) => {}}
      paddingTop={props?.absoluteHeaderHeight}
    />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.CHECKINS },
  ];

  const AboveTabBarComponent = () => {
    return (
      <View style={[globalStyles.flexRowAlCenter, globalStyles.pV12]}>
        <TouchableOpacity
          onPress={() => {
            navigation.canGoBack() && navigation.goBack();
          }}
          style={[globalStyles.mH4, globalStyles.pB4]}
        >
          <Icon
            name="left"
            type="antdesign"
            size={25}
            color={colors['lightTheme'].iconThree}
          />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.poppinSemiBold18,
            { color: colors['lightTheme'].textFive },
          ]}
        >
          {Strings.PRODUCT_DETAILS}
        </Text>
      </View>
    );
  };
  return (
    <View style={{ flex: 1, backgroundColor: 'red' }}>
      <TabView
        currScreenName={ZONOAPPROUTES.ORDERS_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabsTextColor: colors['lightTheme'].textTertiary,
          tabSliderTextColor: colors['lightTheme'].crayolaBlue,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor: colors['lightTheme'].textTertiary,
          tabViewBackgroundColor: '#f3f3f3',
          internalItemPaddingHorizontal: 20,
          // tabSliderBackgroundColor: colors['lightTheme'].red,
          // belowTabBarComponent: belowTabBarComponent,
          // appliedFilterComponent: appliedFilterComponent,
          aboveTabBarComponent: AboveTabBarComponent,
          // showBack: true,
        }}
        viewBackgroundColor={'white'}
        headerTransparentOnScroll={headerTransparentOnScroll}
        bottomInsets={route?.params?.bottomInsets}
      />
      {/* <View
        onLayout={(event) => {
          if (event.nativeEvent.layout.height !== headerHeight) {
            setHeaderHeight(event.nativeEvent.layout.height);
          }
        }}
        style={[
          { backgroundColor: colors['lightTheme'].transparent },
          { flexDirection: 'column', justifyContent: 'space-between' },
          globalStyles.pV16,
          globalStyles.bottomBorderR12,
          globalStyles.posAbsolute,
          globalStyles.width100,

          { top: top },
        ]}
      >
        <AnimatedBlurView
          style={[
            StyleSheet.absoluteFill,
            {
              opacity: headerTransparentOnScroll.interpolate({
                inputRange: [0, 20],
                outputRange: [0, 1],
              }),
            },
          ]}
          blurType="light"
          reducedTransparencyFallbackColor="black"
        />
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH20]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold18,
              globalStyles.mL12,
              { color: colors['lightTheme'].textFive },
            ]}
          >
            {Strings.ORDERS}
          </Text>

          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity
              onPress={() => {
                // ordersScreenSearchFilterBottomSheetModalRef?.current?.present();
              }}
            >
              <Icon
                name="search1"
                type="antdesign"
                size={25}
                color={colors['lightTheme'].textFive}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setOpenDateRange(true);
              }}
            >
              <Icon
                name="calendar"
                type="antdesign"
                size={25}
                color={colors['lightTheme'].textFive}
                style={[globalStyles.mH16]}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Icon
                name="sliders"
                type="font-awesome"
                size={25}
                color={colors['lightTheme'].textFive}
              />
            </TouchableOpacity>
          </View>
        </View>

      
      </View> */}
    </View>
  );
};
