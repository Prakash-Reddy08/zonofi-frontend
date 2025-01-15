import React, { useCallback, useRef } from 'react';
import {
  AppliedFiltersView,
  BottomNavigationStackNavProps,
  DaybookModalGroup,
  DaybookRoutes,
  DaybookScreenModalRef,
  FilterSelectionItemOptions,
} from '@zonofi/zono-app';
import { View, ActivityIndicator } from 'react-native';
import {
  AppliedFilters,
  CheckInsView,
  DateRangeInString,
  InitialSortValues,
  InviteUserType,
  InvoiceSearchModal,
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
  ListInputItemOptions,
  MobileSiftScreen,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSelectedFilterIds,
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
import { DatePickerModal } from 'react-native-paper-dates';
import { isEqual } from 'lodash';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Icon from 'react-native-easy-icon';
const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const DayBookScreen: React.FC<
  BottomNavigationStackNavProps<'DayBookScreen'>
> = ({ navigation, route }) => {
  const ref = useRef<DaybookScreenModalRef>(null);
  const [dateRange, setDateRange] = React.useState<DateRangeInString>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [datesChanged, setDatesChanged] = React.useState(false);
  const [moreOptionsOpen, setMoreOptionsOpen] = React.useState(false);
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);
  const subHeaderText = useGetHeaderText().subHeaderText;
  const downloadDirPath = ReactNativeBlobUtil.fs.dirs.DownloadDir;
  const { downloadFile, isLoading } = useDownloadFile({
    downloadFormat: 'pdf',
    saveFilePath: downloadDirPath,
    onClose: () => {},
    onSuccess: () => setMoreOptionsOpen(false),
  });
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === InviteUserType.SALES_LOWER;

  const RoutesArray: DaybookRoutes[] = [
    'orders',
    'invoices',
    'payments',
    'checkins',
  ];

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  const appliedFilters = useAppSelector(getAppliedFilters);
  const orderCfaIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.cfa
  );
  const orderStatus = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.orderStatus
  );

  const moreOptionActionItems: MoreOptionToolTipItem[] = React.useMemo(
    () => [
      {
        text: Strings.SHARE_ORDER_SUMMARY,
        extraText: `Date: ${moment(dateRange.startDate).format(
          'Do MMM'
        )} - ${moment(dateRange.endDate).format('Do MMM')}`,
        extraTextStyle: [globalStyles.mL38],
        onPress: () => {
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
        },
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
            params: {
              dateRange,
              appliedFilters,
            },
          });
        },
      },
    ],
    [
      selectedPrincipal,
      workspaceId,
      isLoading,
      dateRange,
      orderStatus,
      orderCfaIds,
    ]
  );

  const handlePresentModalPress = React.useCallback(() => {
    if (currentTabIndex === 0) ref.current?.onShowFilterModal();
    else filterModalRef.current?.present();
  }, [currentTabIndex]);

  const handlePresentSearchModalPress = () => {
    if (currentTabIndex === 0) ref.current?.onShowSearchModal();
    else searchModalRef.current?.present();
  };

  const handleAppliedFilterPress = useCallback(
    (filter: FilterSelectionItemOptions) => {
      if (currentTabIndex === 0) ref.current?.openAppliedFilter(filter);
    },
    [currentTabIndex]
  );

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

  const navigateToOrderDetails = (orderId: string, customerId?: string) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: {
        orderId,
        customerId,
        fromDaybook: true,
      },
    });
  };

  const FirstRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => (
      <OrdersView
        paddingTop={props?.absoluteHeaderHeight}
        navigate={navigateToOrderDetails}
        dateRange={dateRange}
        setDatesChanged={setDatesChanged}
        datesChanged={datesChanged}
      />
    ),
    [dateRange]
  );

  const SecondRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => {
      if (isSales) {
        return (
          <CheckInsView
            navigate={(id) => {}}
            paddingTop={props?.absoluteHeaderHeight}
            dateRange={dateRange}
          />
        );
      } else {
        return (
          <InvoiceView
            paddingTop={props?.absoluteHeaderHeight}
            dateRange={dateRange}
            screen={'Daybook'}
          />
        );
      }
    },
    [isSales, dateRange]
  );

  const ThirdRoute = React.useCallback(() => {
    return (
      <PaymentView
        dateRange={dateRange}
        datesChanged={datesChanged}
        setDatesChanged={setDatesChanged}
      />
    );
  }, [dateRange, datesChanged]);

  const FourthRoute = React.useCallback(
    (props: { absoluteHeaderHeight: number }) => {
      return (
        <CheckInsView
          navigate={(id) => {}}
          paddingTop={props?.absoluteHeaderHeight}
          dateRange={dateRange}
        />
      );
    },
    [dateRange]
  );

  const renderScene = React.useMemo(() => {
    let tempScene: any;
    const commonRoutes = {
      first: FirstRoute,
      second: SecondRoute,
    };

    if (isSales) {
      tempScene = SceneMap({
        ...commonRoutes,
      });
    } else {
      tempScene = SceneMap({
        ...commonRoutes,
        third: ThirdRoute,
        fourth: FourthRoute,
      });
    }
    return tempScene;
  }, [isSales, FirstRoute, SecondRoute, ThirdRoute, FourthRoute]);

  const salesSceneList: Route[] = React.useMemo(() => {
    let tempRouteList: Route[] = [{ key: 'first', title: Strings.ORDERS }];
    if (isSales) {
      tempRouteList = [
        ...tempRouteList,
        { key: 'second', title: Strings.CHECKINS },
      ];
    } else {
      tempRouteList = [
        ...tempRouteList,
        { key: 'second', title: Strings.INVOICES },
        { key: 'third', title: Strings.PAYMENTS },
        { key: 'fourth', title: Strings.CHECKINS },
      ];
    }
    return tempRouteList;
  }, [isSales]);

  const shouldShow =
    (isSales && currentTabIndex === 0) ||
    (!isSales && currentTabIndex !== salesSceneList.length - 1);

  const appliedFilterComponent = () => {
    return currentTabIndex === 0 ? (
      <AppliedFiltersView
        screen={MobileSiftScreen.ORDERS}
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
  };

  const isShowAppliedFilter = React.useMemo(
    () =>
      isSales
        ? currentTabIndex === 0
        : currentTabIndex === 0 ||
          currentTabIndex === 1 ||
          currentTabIndex === 2,
    [isSales]
  );

  const onMenuOptionClick = React.useCallback(() => {
    setMoreOptionsOpen((prev) => !prev);
  }, []);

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
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        bottomInsets={route?.params?.bottomInsets}
      />
      <DaybookModalGroup
        ref={ref}
        daybookRoute={RoutesArray[currentTabIndex]}
      />
      {/* {currentTabIndex === 0 && (
        <>
          <OrdersScreenSearchModal
            ref={searchModalRef}
            navigateToOrderDetails={navigateToOrderDetails}
            navigateToPoDetails={navigateToPODetails}
            placeholderText={Strings.SEARCH_BY_ORDER_PO_CO_NUMBER}
            parentScreenType={ZONOAPPROUTES.DAYBOOK_SCREEN}
          />
          <RNSmartFilter
            ref={filterModalRef}
            listInputItemOptions={[
              ListInputItemOptions.cfa,
              ListInputItemOptions.orderStatus,
              ListInputItemOptions.customers,
              ListInputItemOptions.importSource,
              ListInputItemOptions.Ztag,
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
      )} */}
      {!isSales && currentTabIndex === 1 && (
        <>
          <InvoiceSearchModal ref={searchModalRef} dateRange={dateRange} />
          <RNSmartFilter
            ref={filterModalRef}
            listInputItemOptions={[
              ListInputItemOptions.invoiceStatus,
              ListInputItemOptions.cfaPrincipalCustomers,
            ]}
          />
        </>
      )}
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
