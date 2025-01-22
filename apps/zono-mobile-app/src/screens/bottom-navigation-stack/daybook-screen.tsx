import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  AppliedFiltersView,
  BottomNavigationStackNavProps,
  DaybookModalGroup,
  DaybookRoutes,
  DaybookScreenModalRef,
  FilterSelectionItemOptions,
  getSelectedMobileFilterIds,
  DatePickerModal,
} from '@zonofi/zono-app';
import { View, ActivityIndicator } from 'react-native';
import {
  AppliedFilters,
  CheckInsView,
  DateRangeInString,
  InitialSortValues,
  InviteUserType,
  InvoiceView,
  MoreOptionToolTipItem,
  MoreOptionTootlip,
  OrdersView,
  PaymentSearchModal,
  PaymentView,
  RNSmartFilter,
  Route,
  SVGS,
  SceneMap,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useDownloadFile,
  useGetHeaderText,
} from '@zonofi/zono-app';
import {
  ListFilterKeys,
  ListInputItemOptions,
  MobileSiftScreen,
  TrackEventType,
  dispatch,
  getMobileAppliedFilterByScreen,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  getWorkspaceId,
  updateSearchKey,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Icon from 'react-native-easy-icon';

const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
const DOWNLOAD_FORMAT = 'pdf';
const SALES_ROUTES: DaybookRoutes[] = ['orders', 'checkins'];
const NON_SALES_ROUTES: DaybookRoutes[] = [
  'orders',
  'invoices',
  'payments',
  'checkins',
];

const FilterScreenMap: Record<DaybookRoutes, MobileSiftScreen | undefined> = {
  orders: MobileSiftScreen.ORDERS,
  invoices: MobileSiftScreen.INVOICES,
  payments: undefined,
  checkins: undefined,
};

const TabTitleMap: Record<
  DaybookRoutes,
  {
    title: string;
    eventType: TrackEventType;
  }
> = {
  orders: { title: Strings.ORDERS, eventType: TrackEventType.CLICK_ON_ORDERS },
  invoices: {
    title: Strings.INVOICES,
    eventType: TrackEventType.CLICK_INVOICES,
  },
  payments: {
    title: Strings.PAYMENTS,
    eventType: TrackEventType.CLICK_PAYMENTS,
  },
  checkins: {
    title: Strings.CHECKINS,
    eventType: TrackEventType.CLICK_CHECKINS,
  },
};

export const DayBookScreen: React.FC<
  BottomNavigationStackNavProps<'DayBookScreen'>
> = ({ navigation, route }) => {
  const ref = useRef<DaybookScreenModalRef>(null);
  const [dateRange, setDateRange] = useState<DateRangeInString>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);
  const [datesChanged, setDatesChanged] = useState(false);
  const [moreOptionsOpen, setMoreOptionsOpen] = useState(false);
  const searchModalRef = useRef<BottomSheetModal>(null);
  const filterModalRef = useRef<BottomSheetModal>(null);

  const { subHeaderText } = useGetHeaderText();
  const downloadDirPath = ReactNativeBlobUtil.fs.dirs.DownloadDir;
  const { downloadFile, isLoading } = useDownloadFile({
    downloadFormat: DOWNLOAD_FORMAT,
    saveFilePath: downloadDirPath,
    onClose: () => {},
    onSuccess: () => setMoreOptionsOpen(false),
  });

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === InviteUserType.SALES_LOWER;

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.DAYBOOK_SCREEN];
  const RoutesArray: DaybookRoutes[] = isSales
    ? SALES_ROUTES
    : NON_SALES_ROUTES;

  const daybookRoute = useMemo(
    () => RoutesArray[currentTabIndex],
    [RoutesArray, currentTabIndex]
  );

  const currentFilterScreen = useMemo(
    () => FilterScreenMap[daybookRoute],
    [daybookRoute]
  );

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(currentFilterScreen as MobileSiftScreen)
  );
  const orderCfaIds = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.Cfa
  );
  const orderStatus = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.OrderStatus
  );

  const downloadOrderSummary = useCallback(() => {
    const fileName = `order-summary-${moment().toISOString()}`;
    downloadFile({
      filename: fileName,
      method: 'POST',
      url: 'hub/reports/api/v2/order-details-report/download',
      body: {
        sellerWorkspaceId:
          loggedInUserType === 'distributor'
            ? selectedPrincipal.principalWorkspaceId
            : workspaceId,
        startDate: `${moment(dateRange?.startDate).format(
          'YYYY-MM-DD'
        )}T00:00:00.000Z`,
        endDate: moment(dateRange.endDate).format().toString(),
        cfaIds: orderCfaIds,
        status: orderStatus,
      },
      isShare: true,
      shareTitle: Strings.SHARE_ORDER_SUMMARY,
    });
  }, [dateRange, orderCfaIds, orderStatus]);

  const moreOptionActionItems: MoreOptionToolTipItem[] = React.useMemo(
    () => [
      {
        text: Strings.SHARE_ORDER_SUMMARY,
        extraText: `Date: ${moment(dateRange.startDate).format(
          'Do MMM'
        )} - ${moment(dateRange.endDate).format('Do MMM')}`,
        extraTextStyle: [globalStyles.mL38],
        onPress: downloadOrderSummary,
        icon: isLoading ? (
          <ActivityIndicator color={colors['lightTheme'].primaryTextBlack} />
        ) : (
          <Icon
            type="entypo"
            name={'share'}
            size={22}
            color={colors['lightTheme'].primaryTextBlack}
          />
        ),
      },
      {
        text: Strings.ASSIGN_TAGS,
        icon: <SVGS.TagBlack />,
        onPress: () => {
          setMoreOptionsOpen(false);
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
            screen: ZONOAPPROUTES.ORDER_TAG_ASSIGN_SCREEN,
            params: { dateRange },
          });
        },
      },
    ],
    [dateRange, downloadOrderSummary, isLoading, navigation]
  );

  const handlePresentModalPress = useCallback(() => {
    if (currentFilterScreen) ref.current?.onShowFilterModal();
    else filterModalRef.current?.present();
  }, [currentFilterScreen]);

  const handlePresentSearchModalPress = useCallback(() => {
    if (currentFilterScreen) ref.current?.onShowSearchModal();
    else searchModalRef.current?.present();
  }, [currentFilterScreen]);

  const handleAppliedFilterPress = useCallback(
    (filter: FilterSelectionItemOptions) => {
      if (currentFilterScreen) ref.current?.openAppliedFilter(filter);
    },
    [currentFilterScreen]
  );

  const onDismiss = useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDatesChanged(true);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const onCalendarClick = useCallback(() => {
    setOpenDateRange(true);
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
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

  const OrdersRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => (
      <OrdersView
        paddingTop={props?.absoluteHeaderHeight}
        dateRange={dateRange}
        setDatesChanged={setDatesChanged}
        datesChanged={datesChanged}
      />
    ),
    [dateRange, datesChanged]
  );

  const InvoicesRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => (
      <InvoiceView
        paddingTop={props?.absoluteHeaderHeight}
        dateRange={dateRange}
        screen={'Daybook'}
      />
    ),
    [dateRange]
  );

  const PaymentsRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => (
      <PaymentView
        dateRange={dateRange}
        datesChanged={datesChanged}
        setDatesChanged={setDatesChanged}
      />
    ),
    [dateRange, datesChanged]
  );

  const CheckInsRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => {
      return (
        <CheckInsView
          paddingTop={props?.absoluteHeaderHeight}
          dateRange={dateRange}
        />
      );
    },
    [dateRange]
  );

  const routeKeys = useMemo(() => ['first', 'second', 'third', 'fourth'], []);
  const RouteComponentMap: Record<
    DaybookRoutes,
    (props: { absoluteHeaderHeight: number }) => JSX.Element
  > = useMemo(
    () => ({
      orders: OrdersRoute,
      invoices: InvoicesRoute,
      payments: PaymentsRoute,
      checkins: CheckInsRoute,
    }),
    [CheckInsRoute, InvoicesRoute, OrdersRoute, PaymentsRoute]
  );
  const scenelist: Route[] = useMemo(() => {
    const routeList: Route[] = [];
    RoutesArray.forEach((value, index) => {
      const item: Route = { key: routeKeys[index], ...TabTitleMap[value] };
      routeList.push(item);
    });
    return routeList;
  }, [RoutesArray, routeKeys]);

  const renderScene = useMemo(() => {
    const scenes: {
      [key: string]: (props: { absoluteHeaderHeight: number }) => JSX.Element;
    } = {};
    RoutesArray.forEach((value, index) => {
      const key = routeKeys[index];
      const route = RouteComponentMap[value];
      scenes[key] = route;
    });
    return SceneMap(scenes);
  }, [RouteComponentMap, RoutesArray, routeKeys]);

  const shouldShow =
    (isSales && currentTabIndex === 0) ||
    (!isSales && currentTabIndex !== scenelist.length - 1);

  const appliedFilterComponent = useCallback(() => {
    return currentFilterScreen ? (
      <AppliedFiltersView
        screen={currentFilterScreen}
        openFilters={handleAppliedFilterPress}
      />
    ) : (
      <AppliedFilters
        openFilters={() => {
          handlePresentModalPress();
        }}
        initialSortValue={InitialSortValues.initialOrderSort}
      />
    );
  }, [currentFilterScreen, handleAppliedFilterPress, handlePresentModalPress]);

  const isShowAppliedFilter = React.useMemo(
    () =>
      isSales
        ? currentTabIndex === 0
        : currentTabIndex === 0 ||
          currentTabIndex === 1 ||
          currentTabIndex === 2,
    [currentTabIndex, isSales]
  );

  const onMenuOptionClick = React.useCallback(() => {
    setMoreOptionsOpen((prev) => !prev);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <TabView
        currScreenName={ZONOAPPROUTES.DAYBOOK_SCREEN}
        SceneList={scenelist}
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
          appliedFilterComponent: isShowAppliedFilter
            ? appliedFilterComponent
            : undefined,
          onMenuOptionClick,
          dateRange,
        }}
        headerProps={{
          headerText: Strings.DAYBOOK,
          showFilter: shouldShow,
          showSearch: shouldShow,
          showCalender: true,
          showMenuDrawer: true,
          subHeaderText: subHeaderText,
          showMenuOption: currentTabIndex === 0,
          filterScreen: currentFilterScreen,
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        bottomInsets={route?.params?.bottomInsets}
        showBelowTabHeader={true}
      />
      <DaybookModalGroup
        ref={ref}
        daybookRoute={daybookRoute}
        filterScreen={currentFilterScreen}
        dateRange={dateRange}
      />
      {!isSales && currentTabIndex === 2 && (
        <>
          <PaymentSearchModal ref={searchModalRef} dateRange={dateRange} />
          <RNSmartFilter
            ref={filterModalRef}
            listInputItemOptions={[ListInputItemOptions.paymentStatus]}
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
      <MoreOptionTootlip
        top={50}
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
    </View>
  );
};
