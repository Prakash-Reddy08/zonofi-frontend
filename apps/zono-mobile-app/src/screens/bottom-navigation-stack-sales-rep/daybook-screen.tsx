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
  InitialSortValues,
  ListInputItemOptions,
  OrdersScreenSearchModal,
  OrdersView,
  RNSmartFilter,
  Route,
  SceneMap,
  SortFilters,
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
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { DrawerActions } from '@react-navigation/native';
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
    endDate: moment().endOf('day').toString(),
  });

  console.log(JSON.stringify(dateRange), 'ADAFETW');

  const [openDateRange, setOpenDateRange] = React.useState(false);

  const { top } = useSafeAreaInsets();
  // const frame = useSafeAreaFrame();
  // const headerHeight = getDefaultHeaderHeight(frame, false, top);
  const [headerHeight, setHeaderHeight] = React.useState(0);
  const headerTransparentOnScroll = new RNAnimated.Value(0);
  const ordersScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  const handlePresentModalPress = React.useCallback(() => {
    filterModalRef.current?.present();
  }, []);

  const handlePresentSearchModalPress = () => {
    ordersScreenSearchFilterBottomSheetModalRef.current?.present();
  };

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

  const navigateToOrderDetails = (id: number, customerId?: string) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: { id: id, customerId: customerId },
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
      headerTransparentOnScroll={headerTransparentOnScroll}
    />
  );

  const SecondRoute = (props) => (
    // <TrackPOView navigate={navigateToPODetails} dateRange={dateRange} />
    <CheckInsView
      navigate={(id) => {}}
      paddingTop={props?.absoluteHeaderHeight}
      headerTransparentOnScroll={headerTransparentOnScroll}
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

  return (
    <View style={{ flex: 1, backgroundColor: 'red' }}>
      <TabView
        currScreenName={ZONOAPPROUTES.ORDERS_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          internalItemPaddingHorizontal: 20,
          // tabSliderBackgroundColor: colors['lightTheme'].red,
          // belowTabBarComponent: belowTabBarComponent,
          // appliedFilterComponent: appliedFilterComponent,
          // aboveTabBarComponent: AboveTabBarComponent,
          // showBack: true,
          showHeader: true,
          handlePresentModalPress,
          handlePresentSearchModalPress,
        }}
        headerProps={{
          headerText: Strings.DAYBOOK,
          showFilter: currentTabIndex == 0,
          showSearch: currentTabIndex === 0,
          showMenuDrawer: true,
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        headerTransparentOnScroll={headerTransparentOnScroll}
        bottomInsets={route?.params?.bottomInsets}
      />
      {currentTabIndex === 0 && (
        <OrdersScreenSearchModal
          ref={ordersScreenSearchFilterBottomSheetModalRef}
          navigateToOrderDetails={navigateToOrderDetails}
          navigateToPoDetails={navigateToPODetails}
          placeholderText={Strings.SEARCH_BY_ORDER_PO_CO_NUMBER}
        />
      )}
      {currentTabIndex === 0 && (
        <RNSmartFilter
          ref={filterModalRef}
          listInputItemOptions={[
            ListInputItemOptions.cfa,
            ListInputItemOptions.headDivisions,
            ListInputItemOptions.orderStatus,
          ]}
          sortFilters={[
            SortFilters.orderDateFilter,
            SortFilters.skuCountFilter,
            SortFilters.orderAmountFilter,
            SortFilters.orderSavingsFilter,
          ]}
          initialSortField={InitialSortValues.initialOrderSort}
        />
      )}
    </View>
  );
};
