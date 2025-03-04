import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import {
  MobileSiftScreen,
  TrackEventType,
  dispatch,
  getQueryParams,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  getUserData,
  getWorkspaceId,
  updateSearchKey,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  BottomNavigationStackNavProps,
  CheckInsList,
  DateRangeInString,
  DaybookModalGroup,
  DaybookRoutes,
  DaybookScreenModalRef,
  DownloadFileUrlData,
  FilterSelectionItemOptions,
  InviteUserType,
  InvoiceView,
  MoreOptionToolTipItem,
  MoreOptionTootlip,
  OrdersView,
  PaymentView,
  Route,
  SVGS,
  SceneMap,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  useDownloadFile,
  useGetHeaderText,
} from '@zonofi/zono-app';
import moment from 'moment';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Icon from 'react-native-easy-icon';

const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
const DOWNLOAD_FORMAT = 'xls';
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
  payments: MobileSiftScreen.PAYMENTS,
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
  const userData = useAppSelector(getUserData);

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

  const downloadActivity = useCallback(() => {
    const startDate = `${moment().format('MM-DD-YYYY')}`;
    const endDate = `${moment().format('MM-DD-YYYY')}`;
    const fileName = `salesmen_detail_report_${startDate}_to_${endDate}`;
    const sellerWorkspaceId =
      loggedInUserType === InviteUserType.DISTRIBUTOR
        ? selectedPrincipal.principalWorkspaceId
        : workspaceId;

    const params = {
      startDate: startDate,
      endDate: endDate,
      sellerWorkspaceId: sellerWorkspaceId,
      ...(isSales ? { teamMemberId: userData?.inviteId } : {}),
    };

    downloadFile({
      filename: fileName,
      method: 'GET',
      url: `hub/reports/api/v1/salesmen-detail-report/download/${sellerWorkspaceId}?${getQueryParams(
        params
      )}`,
      isShare: true,
      shareTitle: Strings.SHARE_ACTIVITY_SUMMARY,
    } as DownloadFileUrlData);
  }, []);

  const moreOptionActionItems: MoreOptionToolTipItem[] = React.useMemo(
    () => [
      {
        text: Strings.ACTIVITY_DOWNLOAD,
        onPress: downloadActivity,
        icon: isLoading ? (
          <ActivityIndicator color={colors['lightTheme'].primaryTextBlack} />
        ) : (
          <Icon
            type="feather"
            name={'download'}
            size={20}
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
    [dateRange, downloadActivity, isLoading, navigation]
  );

  const handlePresentModalPress = useCallback(() => {
    if (currentFilterScreen) ref.current?.onShowFilterModal();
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

  const PaymentsRoute = React.useCallback(() => <PaymentView />, []);

  const CheckInsRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => {
      return (
        <CheckInsList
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
          // handlePresentSearchModalPress,
          onCalendarClick,
          onMenuOptionClick,
          handleAppliedFilterPress,
          dateRange,
        }}
        headerProps={{
          headerText: Strings.DAYBOOK,
          showFilter: !['checkins'].includes(daybookRoute),
          showSearch: daybookRoute !== 'checkins',
          showMenuDrawer: true,
          subHeaderText: subHeaderText,
          showMenuOption: daybookRoute === 'orders',
          filterScreen: currentFilterScreen,
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        bottomInsets={route?.params?.bottomInsets}
        showBelowTabHeader={daybookRoute !== 'checkins'}
      />
      <DaybookModalGroup
        ref={ref}
        daybookRoute={daybookRoute}
        filterScreen={currentFilterScreen}
        dateRange={dateRange}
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
