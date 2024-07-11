import React from 'react';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { View, Animated as RNAnimated, Text } from 'react-native';
import {
  CheckInsView,
  ComingSoonPlaceholder,
  InitialSortValues,
  InvoiceSearchModal,
  InvoiceView,
  OrdersScreenSearchModal,
  OrdersView,
  RNSmartFilter,
  Route,
  SVGS,
  SceneMap,
  SortFilters,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useGetHeaderText,
} from '@zonofi/zono-app';
import {
  ListInputItemOptions,
  clearAppliedFilter,
  dispatch,
  getTabsCurrentIndex,
  updateSearchKey,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

import moment from 'moment';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import { DatePickerModal } from 'react-native-paper-dates';
import { isEqual } from 'lodash';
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
  const subHeaderText = useGetHeaderText().subHeaderText;

  const handlePresentModalPress = React.useCallback(() => {
    filterModalRef.current?.present();
  }, []);

  const handlePresentSearchModalPress = () => {
    ordersScreenSearchFilterBottomSheetModalRef.current?.present();
  };

  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === 'sales';
  const isPrincipal = loggedInUserType === 'principal';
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
        dispatch(
          updateSelectedPrincipal({
            principalWorkspaceId: '',
            inviteId: '',
            customerName: '',
            id: '',
            workspaceId: '',
          })
        );
      };
    }, [])
  );

  React.useEffect(() => {
    if (
      route.params?.dateRange &&
      !isEqual(route.params.dateRange, dateRange)
    ) {
      setDateRange(route.params.dateRange);
    }
  }, [route]);

  const navigateToOrderDetails = (
    orderId: number,
    poFileId?: string,
    importSource?: string,
    customerId?: string,
    fromDaybook?: boolean
  ) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: {
        orderId,
        poFileId,
        importSource,
        customerId,
        fromDaybook: true,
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

  const FirstRoute = (props: { absoluteHeaderHeight: number }) => (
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

  const SecondRoute = (props: { absoluteHeaderHeight: number }) => {
    if (isPrincipal) {
      return (
        <InvoiceView
          paddingTop={props?.absoluteHeaderHeight}
          dateRange={dateRange}
          screen={'Daybook'}
        />
      );
    } else if (isSales) {
      return (
        <CheckInsView
          navigate={(id) => {}}
          paddingTop={props?.absoluteHeaderHeight}
          headerTransparentOnScroll={headerTransparentOnScroll}
          dateRange={dateRange}
        />
      );
    }
  };

  const ThirdRoute = () => {
    return <ComingSoonPlaceholder featureName={Strings.PAYMENTS} />;
  };

  let renderScene: any;
  const commonRoutes = {
    first: FirstRoute,
    second: SecondRoute,
  };

  if (isPrincipal) {
    renderScene = SceneMap({
      ...commonRoutes,
      third: ThirdRoute,
    });
  } else if (isSales) {
    renderScene = SceneMap({
      ...commonRoutes,
    });
  }

  let salesSceneList: Route[] = [{ key: 'first', title: Strings.ORDERS }];
  if (isSales) {
    salesSceneList = [
      ...salesSceneList,
      { key: 'second', title: Strings.CHECKINS },
    ];
  } else if (isPrincipal) {
    salesSceneList = [
      ...salesSceneList,
      { key: 'second', title: Strings.INVOICES },
      { key: 'third', title: Strings.PAYMENTS },
    ];
  }

  return (
    <View style={{ flex: 1 }}>
      <TabView
        currScreenName={ZONOAPPROUTES.ORDERS_SCREEN}
        SceneList={salesSceneList}
        renderScene={renderScene}
        initialPagePosition={route?.params?.id || 0}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabContainerStyle: { marginTop: 20 },
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          internalItemPaddingHorizontal: 20,
          showHeader: true,
          handlePresentModalPress,
          handlePresentSearchModalPress,
          onCalendarClick,
        }}
        headerProps={{
          headerText: Strings.DAYBOOK,
          showFilter:
            (isSales && currentTabIndex === 0) ||
            (isPrincipal && currentTabIndex !== salesSceneList.length - 1),
          showSearch:
            (isSales && currentTabIndex === 0) ||
            (isPrincipal && currentTabIndex !== salesSceneList.length - 1),
          showCalender: currentTabIndex !== 2,
          showMenuDrawer: true,
          subHeaderText: subHeaderText,
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        headerTransparentOnScroll={headerTransparentOnScroll}
        bottomInsets={route?.params?.bottomInsets}
      />

      {currentTabIndex === 0 && (
        <>
          <OrdersScreenSearchModal
            ref={ordersScreenSearchFilterBottomSheetModalRef}
            navigateToOrderDetails={navigateToOrderDetails}
            navigateToPoDetails={navigateToPODetails}
            placeholderText={Strings.SEARCH_BY_ORDER_PO_CO_NUMBER}
            parentScreenType={ZONOAPPROUTES.DAYBOOK_SCREEN}
          />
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
        </>
      )}
      {isPrincipal && currentTabIndex === 1 && (
        <>
          <InvoiceSearchModal
            ref={ordersScreenSearchFilterBottomSheetModalRef}
            dateRange={dateRange}
          />
          <RNSmartFilter
            ref={filterModalRef}
            listInputItemOptions={[
              ListInputItemOptions.invoiceStatus,
              ListInputItemOptions.cfaPrincipalCustomers,
            ]}
          />
        </>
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
