import React, { useCallback, useState } from 'react';
import {
  AppliedFiltersView,
  FilterSelectionItemOptions,
  getSelectedMobileFilterIds,
  QuickLinksStackNavProps,
  SmartFilter,
  SmartFilterRef,
} from '@zonofi/zono-app';
import {
  OrdersScreenSearchModal,
  OrdersView,
  Strings,
  ZONOAPPROUTES,
  TopHeader,
  colors,
  globalStyles,
  MoreOptionTootlip,
  MoreOptionToolTipItem,
  useDownloadFile,
  SVGS,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  clearAppliedFilter,
  dispatch,
  updateSearchKey,
  useAppSelector,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useGetLoggedInUserType,
  MobileSiftScreen,
  ListFilterKeys,
  getMobileAppliedFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native';
import Icon from 'react-native-easy-icon';

export const OrdersScreen: React.FC<
  QuickLinksStackNavProps<'OrdersScreen'>
> = ({ navigation, route }) => {
  const isNavigationFromThread = route?.params?.isThread;
  // ref
  const filterRef = React.useRef<SmartFilterRef>(null);
  const ordersScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    filterRef.current?.openFilterModal();
  }, []);

  const handleAppliedFilterPress = (filter: FilterSelectionItemOptions) => {
    filterRef?.current?.openFilterModal();
    filterRef?.current?.setFilterPage(filter);
  };

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const [openDateRange, setOpenDateRange] = useState(false);
  const [datesChanged, setDatesChanged] = useState(false);
  const [moreOptionsOpen, setMoreOptionsOpen] = useState(false);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUserType = useGetLoggedInUserType();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.ORDERS)
  );
  const orderCfaIds =
    getSelectedMobileFilterIds(appliedFilters, ListFilterKeys.Cfa) || [];
  const orderStatus =
    getSelectedMobileFilterIds(appliedFilters, ListFilterKeys.OrderStatus) ||
    [];

  const { downloadFile, isLoading } = useDownloadFile({
    downloadFormat: 'pdf',
    onClose: () => {},
    onSuccess: () => setMoreOptionsOpen(false),
  });

  const onMenuOptionClick = React.useCallback(() => {
    setMoreOptionsOpen((prev) => !prev);
  }, []);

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
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDatesChanged(true);
      setDateRange({
        startDate: startDate,
        endDate: endDate,
      });
    },
    [setOpenDateRange, setDateRange]
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const navigateToOrderDetails = (orderId: string, customerId?: string) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: {
        orderId,
        customerId,
      },
    });
  };

  const handlePresentSearchModalPress = () => {
    ordersScreenSearchFilterBottomSheetModalRef.current?.present();
  };

  return (
    <React.Fragment>
      <View
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].background },
        ]}
      >
        <TopHeader
          headerText={Strings.ORDERS}
          subHeaderText={
            isNavigationFromThread
              ? `${selectedPrincipalAccount.spaceName}`
              : `${selectedPrincipalAccount.spaceName}`
          }
          onGoBack={() => {
            navigation?.canGoBack() && navigation?.goBack();
          }}
          onSearchClick={handlePresentSearchModalPress}
          onFilterClick={handlePresentModalPress}
          onCalendarClick={() => {
            setOpenDateRange(true);
          }}
          onMenuOptionClick={
            loggedInUserType !== 'distributor' && onMenuOptionClick
          }
          filterScreen={MobileSiftScreen.ORDERS}
        />
        <AppliedFiltersView
          screen={MobileSiftScreen.ORDERS}
          openFilters={handleAppliedFilterPress}
        />
        <OrdersView
          navigate={navigateToOrderDetails}
          dateRange={dateRange}
          datesChanged={datesChanged}
          setDatesChanged={setDatesChanged}
        />
      </View>
      <OrdersScreenSearchModal
        ref={ordersScreenSearchFilterBottomSheetModalRef}
        navigateToOrderDetails={navigateToOrderDetails}
        placeholderText={Strings.SEARCH_BY_ORDER_PO_CO_NUMBER}
      />
      <SmartFilter
        ref={filterRef}
        screen={MobileSiftScreen.ORDERS}
        listFilterFields={[ListFilterKeys.ImportSource]}
      />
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
    </React.Fragment>
  );
};
