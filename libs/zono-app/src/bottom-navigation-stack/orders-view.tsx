import React, { useCallback, useEffect, useState } from 'react';
import { RefreshControl, View } from 'react-native';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  clearMobileAppliedFiltersByScreen,
  dispatch,
  getMobileAppliedFilterByScreen,
  getMobileSearchByScreen,
  getNotifyOrderStatus,
  getSelectedPrincipalAccount,
  getUserId,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  OrderData,
  SortDirection,
  store,
  updateMobileAppliedFiltersByScreen,
  updateMobileFiltersByScreen,
  updateNotifyOrderStatus,
  useAppSelector,
  useGetLoggedInUserType,
  useListOrdersMutation,
  useOrdersFiltersMutation,
} from '@zonofi/seller-rtk-store';
import _, { uniqBy } from 'lodash';
import moment from 'moment';
import { SVGS } from '../assets';
import { EmptyStateView, ListShimmerLoader, Toast } from '../common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  DEFAULT_DATE_RANGE_MAP,
  ZONOAPPROUTES,
} from '../constants';
import { usePagination } from '../helpers';
import { colors, globalStyles } from '../styles';
import { LatestOrderCard } from './latest-order-card';
import { getSelectedFilterIds } from '../smart-filter';
import { Strings } from '../locales';
import { ActivityIndicator } from 'react-native-paper';
import { InviteUserType } from '../types';

interface OrdersViewProps {
  paddingTop?: number;
  paddingBottom?: number;
  setDatesChanged?: (val: boolean) => void;
  datesChanged?: boolean;
  isSelectable?: boolean;
  onSelectionChange?: (selectedIds: string[], ordersData: OrderData[]) => void;
  ignoreDraftFilter?: boolean;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  datesChanged,
  setDatesChanged,
  paddingTop = 0,
  paddingBottom = 20,
  isSelectable = false,
  onSelectionChange,
  ignoreDraftFilter = false,
}) => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updateNotifyOrderStatus(''));
        dispatch(
          updateMobileFiltersByScreen({
            screen: MobileSiftScreen.ORDERS,
            filter: {
              listFilter: {
                [ListFilterKeys.OrderStatus]: {
                  multiSelect: false,
                  value: [],
                },
              },
            },
          })
        );
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.ORDERS,
          })
        );
      };
    }, [])
  );

  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const [fetchOrderFilters] = useOrdersFiltersMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const mobileSearch = useAppSelector(
    getMobileSearchByScreen(MobileSiftScreen.ORDERS)
  );
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.ORDERS)
  );
  const notifyOrderStatus = useAppSelector(getNotifyOrderStatus);
  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUserId);
  const loggedInUserType = useGetLoggedInUserType();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const sortField = appliedFilters?.sortFilter;
  const dateRange =
    appliedFilters?.dateRange ||
    DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.ORDERS];
  const pageSize = 20;

  const [ordersData, setOrdersData] = useState<OrderData[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const routes = useRoute();

  const customerId = React.useMemo(
    () =>
      routes.name === ZONOAPPROUTES.DAYBOOK_SCREEN
        ? ''
        : selectedPrincipal?.inviteId || workspaceId,
    [routes, selectedPrincipal, workspaceId]
  );

  const sellerWorkspaceId = React.useMemo(
    () =>
      routes.name === ZONOAPPROUTES.DAYBOOK_SCREEN
        ? workspaceId
        : selectedPrincipal?.principalWorkspaceId || workspaceId,
    [routes, selectedPrincipal, workspaceId]
  );

  const divisionIds =
    getSelectedFilterIds(appliedFilters, ListFilterKeys.Divisions) || [];
  const cfaIds = getSelectedFilterIds(appliedFilters, ListFilterKeys.Cfa) || [];
  const status =
    getSelectedFilterIds(appliedFilters, ListFilterKeys.OrderStatus) || [];
  const customerIds =
    getSelectedFilterIds(appliedFilters, ListFilterKeys.Customers) || [];
  const importSource = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.ImportSource
  )[0];
  const tagIds =
    getSelectedFilterIds(appliedFilters, ListFilterKeys.OrderTags).map(
      Number
    ) || [];
  const sourceFilter = getSelectedFilterIds(
    appliedFilters,
    ListFilterKeys.OrderSource
  )[0];

  const getOrders = React.useCallback(
    (searchKeyword?: string) => {
      fetchOrders({
        params: {
          workspaceId: sellerWorkspaceId,
        },
        body: {
          workspaceId: sellerWorkspaceId,
          customerId,
          pageNo,
          pageSize,
          skip: pageNo,
          sortBy: sortField?.field || '',
          sortDirection: sortField?.direction || SortDirection.ASCENDING,
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
          includeStatus: true,
          startDate: moment(dateRange?.startDate?.toISOString())
            .startOf('day')
            .format(),
          endDate: dateRange?.endDate
            ? moment(dateRange?.endDate?.toISOString())
                .add(1, 'days')
                .startOf('day')
                .format()
            : moment(dateRange?.startDate?.toISOString())
                .add(1, 'days')
                .startOf('day')
                .format(),
          filterModel: {
            cfaIds,
            status:
              status && status.length > 0
                ? status
                : ignoreDraftFilter
                  ? ['SubmittedByCustomer', 'Dispatched', 'Approved']
                  : [],
            divisionIds,
            customerIds,
            importSource,
            tagIds,
            sourceFilter,
          },
          ...(searchKeyword ? { searchKeyword } : {}),
          ...(loggedInUserType === InviteUserType.SALES_LOWER
            ? { userId }
            : {}),
        },
      });
      setDatesChanged?.(false);
    },
    [
      appliedFilters,
      pageNo,
      dateRange?.startDate,
      dateRange?.endDate,
      customerId,
      ignoreDraftFilter,
    ]
  );

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !ordersResponse.isLoading &&
      ordersResponse?.data
    ) {
      let orders = (ordersResponse.data.order ?? []) as OrderData[];

      if (ignoreDraftFilter) {
        orders = orders.filter((order) => order.status !== 'AddingItems');
      }

      setOrdersData((prevData) => {
        const mergedOrders = pageNo === 1 ? orders : [...prevData, ...orders];
        return uniqBy(mergedOrders, 'id');
      });
    }
  }, [ordersResponse, config, ignoreDraftFilter, pageNo]);

  useEffect(() => {
    paginate(ordersResponse, ordersResponse?.data?.order, () => {});
  }, [ordersResponse]);

  const handleEndReached = () => {
    if (!_.isEmpty(ordersResponse?.data?.order)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (refreshing) {
      if (pageNo === 1) {
        if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2)
          getOrders(mobileSearch?.searchKey);
        else getOrders();
      }
      resetPageNo();
    }
  }, [pageNo, refreshing, getOrders]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters, datesChanged]);

  React.useEffect(() => {
    fetchOrderFilters({
      workspaceId: sellerWorkspaceId,
      customerId: selectedPrincipal?.inviteId ?? '',
      startDate: moment(dateRange?.startDate).format().toString(),
      endDate: moment(dateRange?.endDate).format().toString(),
      filterModel: {
        status: ignoreDraftFilter
          ? ['SubmittedByCustomer', 'Dispatched', 'Approved']
          : ['SubmittedByCustomer', 'Dispatched', 'Approved', 'AddingItems'],
      },
    })
      .unwrap()
      .then(() => {
        dispatch(
          updateMobileAppliedFiltersByScreen({
            screen: MobileSiftScreen.ORDERS,
          })
        );
      });
  }, [notifyOrderStatus, JSON.stringify(dateRange)]);

  React.useEffect(() => {
    if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2)
      getOrders(mobileSearch?.searchKey);
    else getOrders();
  }, [getOrders]);

  React.useEffect(() => {
    if (mobileSearch?.active && mobileSearch?.searchKey?.length > 2) {
      if (pageNo === 1) {
        getOrders(mobileSearch?.searchKey);
      } else resetPageNo();
    } else if (mobileSearch?.active && !mobileSearch?.searchKey.length) {
      getOrders();
    } else if (!mobileSearch?.active && mobileSearch?.searchKey.length) {
      if (pageNo === 1) {
        getOrders();
      } else resetPageNo();
    }
  }, [mobileSearch]);

  const navigateToOrderDetails = useCallback(
    (orderId: string, customerId?: string) => {
      if (routes.name === ZONOAPPROUTES.SEND_ORDER_RECEIPT_SCREEN) {
        setSelectedIds((prev) => {
          if (prev.includes(orderId)) {
            return prev.filter((id) => id !== orderId);
          } else {
            return [...prev, orderId];
          }
        });
      } else {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
          screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
          params: {
            orderId,
            customerId,
            fromDaybook: true,
          },
        });
      }
    },
    [navigation]
  );

  useEffect(() => {
    if (isSelectable && onSelectionChange && ordersData) {
      onSelectionChange(selectedIds, ordersData);
    }
  }, [selectedIds, ordersData]);

  const renderItem = React.useCallback(
    ({ item }: { item: OrderData }) => {
      return (
        <LatestOrderCard
          orderItem={item}
          onPress={navigateToOrderDetails}
          isLatest={false}
          isSelectable={isSelectable}
          selectedIds={selectedIds}
        />
      );
    },
    [selectedIds]
  );

  return pageNo === 1 && config?.loading ? (
    <View style={[globalStyles.mT10]}>
      <ListShimmerLoader
        paddingTop={paddingTop}
        height={ACTUAL_HEIGHT * 0.19}
        width={ACTUAL_WIDTH * 0.94}
        shimmerStyle={[globalStyles.mV6]}
      />
    </View>
  ) : (
    <React.Fragment>
      <FlashList
        data={ordersData}
        estimatedItemSize={200}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingTop: paddingTop || 4,
          paddingBottom: paddingBottom,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.2}
        ListEmptyComponent={() =>
          !(ordersResponse?.isUninitialized || ordersResponse?.isLoading) &&
          _.isEmpty(ordersResponse?.data?.order) && (
            <View style={[globalStyles.flex1]}>
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={Strings.NO_ORDERS_FOUND}
              />
            </View>
          )
        }
        ListFooterComponent={
          config.paginatedLoading ? (
            <ActivityIndicator
              size={'small'}
              color={colors['lightTheme'].secondaryBlack}
            />
          ) : null
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        extraData={selectedIds}
      />
      <Toast />
    </React.Fragment>
  );
};
