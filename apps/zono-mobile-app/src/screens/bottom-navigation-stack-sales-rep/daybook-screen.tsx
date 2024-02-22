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
  const ordersScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);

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

  const AboveTabBarComponent = () => {
    return (
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.mT30,
          { paddingHorizontal: 25 },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold24,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          Day Book
        </Text>

        {currentTabIndex === 0 && (
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity
              onPress={() => {
                ordersScreenSearchFilterBottomSheetModalRef?.current?.present();
              }}
            >
              <Icon
                name="search1"
                type="antdesign"
                color="#808285"
                size={23}
                style={[globalStyles.mR16]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                filterModalRef?.current?.present();
              }}
            >
              <Icon
                name="sliders"
                type="font-awesome"
                color="#808285"
                size={23}
              />
            </TouchableOpacity>
          </View>
        )}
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
          tabsTextColor: colors['lightTheme'].textPrimary,
          tabSliderTextColor: colors['lightTheme'].crayolaBlue,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor: colors['lightTheme'].textPrimary,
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
