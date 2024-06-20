import React from 'react';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { View, Animated as RNAnimated } from 'react-native';
import {
  CheckInsView,
  InitialSortValues,
  OrdersScreenSearchModal,
  OrdersView,
  RNSmartFilter,
  Route,
  SceneMap,
  SortFilters,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import {
  ListInputItemOptions,
  clearAppliedFilter,
  dispatch,
  getTabsCurrentIndex,
  getUserData,
  store,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import moment from 'moment';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import { DatePickerModal } from 'react-native-paper-dates';
const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
export const DayBookScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'DayBookScreen'>
> = ({ navigation, route }) => {
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [datesChanged, setDatesChanged] = React.useState(false);
  const headerTransparentOnScroll = new RNAnimated.Value(0);
  const ordersScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  const userData = getUserData(store.getState());
  const userName = getFormattedName(userData?.firstName || '');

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
      setDatesChanged(true);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const onCalendarClick = React.useCallback(() => {
    setOpenDateRange(true);
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const navigateToOrderDetails = (
    orderId: number,
    poFileId?: string,
    importSource?: string,
    customerId?: string
  ) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: {
        orderId,
        poFileId,
        importSource,
        customerId,
      },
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
      setDatesChanged={setDatesChanged}
      datesChanged={datesChanged}
      headerTransparentOnScroll={headerTransparentOnScroll}
      parentScreenType={ZONOAPPROUTES.DAYBOOK_SCREEN}
    />
  );

  const SecondRoute = (props) => (
    // <TrackPOView navigate={navigateToPODetails} dateRange={dateRange} />
    <CheckInsView
      navigate={(id) => {}}
      paddingTop={props?.absoluteHeaderHeight}
      headerTransparentOnScroll={headerTransparentOnScroll}
      dateRange={dateRange}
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
          onCalendarClick,
        }}
        headerProps={{
          headerText: Strings.DAYBOOK,
          showFilter: currentTabIndex === 0,
          showSearch: currentTabIndex === 0,
          showCalender: true,
          showMenuDrawer: true,
          subHeaderText: userName,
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
          parentScreenType={ZONOAPPROUTES.DAYBOOK_SCREEN}
        />
      )}
      {currentTabIndex === 0 && (
        <RNSmartFilter
          ref={filterModalRef}
          listInputItemOptions={[
            ListInputItemOptions.cfa,
            ListInputItemOptions.headDivision,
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
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={
          dateRange.endDate
            ? moment(dateRange.endDate).toDate()
            : moment(dateRange.startDate).toDate()
        }
        onConfirm={onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
    </View>
  );
};
