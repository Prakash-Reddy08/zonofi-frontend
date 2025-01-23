import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  clearAppliedFilter,
  dispatch,
  getMobileAppliedFilterByScreen,
  getMobileSearchByScreen,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  OrderData,
  SortDirection,
  store,
  useAppSelector,
  useListOrdersMutation,
  useOrdersFiltersMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React, { useCallback, useEffect, useState } from 'react';
import { RefreshControl } from 'react-native';
import { SVGS } from '../assets';
import { EmptyStateView, ListShimmerLoader, Toast } from '../common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { usePagination } from '../helpers';
import { colors, globalStyles } from '../styles';
import { DateRangeInString } from '../types';
import { LatestOrderCard } from './latest-order-card';
import { getSelectedMobileFilterIds } from '../smart-filter';

interface OrdersViewProps {
  dateRange: DateRangeInString;
  paddingTop?: number;
  setDatesChanged?: (val: boolean) => void;
  datesChanged?: boolean;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  dateRange,
  datesChanged,
  setDatesChanged,
  paddingTop = 0,
}) => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const [fetchOrderFilters] = useOrdersFiltersMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const mobileSearch = useAppSelector(
    getMobileSearchByScreen(MobileSiftScreen.ORDERS)
  );
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.ORDERS)
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const sortField = appliedFilters?.sortFilter;
  const pageSize = 20;

  const [ordersData, setOrdersData] = useState<OrderData[]>();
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

  const getOrders = React.useCallback(
    (searchKeyword?: string) => {
      fetchOrders({
        params: {
          workspaceId: sellerWorkspaceId,
        },
        body: {
          workspaceId: sellerWorkspaceId,
          customerId: customerId,
          pageNo: pageNo,
          pageSize: pageSize,
          skip: pageNo,
          sortBy: sortField?.field || '',
          sortDirection: sortField?.direction || SortDirection.ASCENDING,
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
          includeStatus: true,
          startDate: moment(dateRange?.startDate?.toString())
            .startOf('day')
            .format(),
          endDate: dateRange?.endDate
            ? moment(dateRange?.endDate?.toString())
                .add(1, 'days')
                .startOf('day')
                .format()
            : moment(dateRange?.startDate?.toString())
                .add(1, 'days')
                .startOf('day')
                .format(),
          filterModel: {
            cfaIds,
            status,
            divisionIds,
            customerIds,
            importSource,
            tagIds,
          },
          ...(searchKeyword ? { searchKeyword } : {}),
        },
      });
      setDatesChanged?.(false);
    },
    [appliedFilters, pageNo, dateRange?.startDate, dateRange?.endDate]
  );
  useEffect(() => {
    if (!config.loading && !config.paginatedLoading && ordersResponse?.data) {
      if (pageNo === 1) {
        setOrdersData(ordersResponse?.data?.order);
      } else {
        setOrdersData((prevData) => [
          ...prevData,
          ...(ordersResponse?.data?.order || []),
        ]);
      }
    }
  }, [ordersResponse, config]);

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

  const divisionIds =
    getSelectedMobileFilterIds(appliedFilters, ListFilterKeys.Divisions) || [];
  const cfaIds =
    getSelectedMobileFilterIds(appliedFilters, ListFilterKeys.Cfa) || [];
  const status =
    getSelectedMobileFilterIds(appliedFilters, ListFilterKeys.OrderStatus) ||
    [];

  const customerIds =
    getSelectedMobileFilterIds(appliedFilters, ListFilterKeys.Customers) || [];
  const importSource = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.ImportSource
  )[0];
  const tagIds =
    getSelectedMobileFilterIds(appliedFilters, ListFilterKeys.OrderTags).map(
      Number
    ) || [];

  React.useEffect(() => {
    fetchOrderFilters({
      workspaceId: sellerWorkspaceId,
      customerId: customerId,
      startDate: moment(dateRange?.startDate?.toString()).format().toString(),
      endDate: moment(dateRange?.endDate?.toString()).format().toString(),
      filterModel: {
        divisionIds,
        cfaIds,
        status,
        customerIds,
        importSource,
        tagIds,
      },
    });
  }, []);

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

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          clearAppliedFilter({
            field: 'orderDate',
            direction: SortDirection.DESCENDING,
          })
        );
      };
    }, [])
  );

  const navigateToOrderDetails = useCallback(
    (orderId: string, customerId?: string) => {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
        params: {
          orderId,
          customerId,
          fromDaybook: true,
        },
      });
    },
    [navigation]
  );

  const renderItem = React.useCallback(
    ({ item }: { item: OrderData }) => {
      return (
        <LatestOrderCard
          orderItem={item}
          onPress={navigateToOrderDetails}
          isLatest={false}
        />
      );
    },
    [navigateToOrderDetails]
  );

  return pageNo === 1 && config?.loading ? (
    <ListShimmerLoader
      paddingTop={paddingTop}
      height={ACTUAL_HEIGHT * 0.19}
      width={ACTUAL_WIDTH * 0.94}
      shimmerStyle={[globalStyles.mV6]}
    />
  ) : (
    <React.Fragment>
      <FlashList
        data={ordersData}
        estimatedItemSize={200}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingTop: paddingTop || 4,
          paddingBottom: globalStyles.pB20.paddingBottom,
          backgroundColor: colors['lightTheme'].background,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.2}
        ListEmptyComponent={() =>
          !(ordersResponse?.isUninitialized || ordersResponse?.isLoading) &&
          _.isEmpty(ordersResponse?.data?.order) && (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={Strings.NO_ORDERS_FOUND}
            />
          )
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <Toast />
    </React.Fragment>
  );
};
