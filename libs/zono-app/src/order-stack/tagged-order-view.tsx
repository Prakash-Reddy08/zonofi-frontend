import { FlashList } from '@shopify/flash-list/src';
import {
  MobileSiftScreen,
  OrderData,
  getIsDistributorFlow,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useListOrdersMutation,
  useOrdersFiltersMutation,
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { RefreshControl } from 'react-native';
import { SVGS } from '../assets';
import { LatestOrderCard } from '../bottom-navigation-stack';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { usePagination } from '../helpers';
import { colors, globalStyles } from '../styles';
import { DateRangeInString } from '../types';
import { getSelectedMobileFilterIds } from '../smart-filter';
interface TaggedOrderViewProps {
  navigate: (orderId: string, customerId?: string) => void;
  dateRange: DateRangeInString;
  selectedIds?: string[];
}

export const TaggedOrderView: React.FC<TaggedOrderViewProps> = ({
  navigate,
  dateRange,
  selectedIds = [],
}) => {
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.ORDERS)
  );

  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const [fetchOrderFilters] = useOrdersFiltersMutation();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const sortField = appliedFilters?.sortFilter || {
    field: 'orderDate',
    direction: 'desc',
  };
  const pageSize = 20;

  const [ordersData, setOrdersData] = useState<OrderData[]>();

  const customerId = React.useMemo(
    () => (isDistributorFlow ? selectedPrincipal?.inviteId : ''),
    [isDistributorFlow, selectedPrincipal]
  );

  const sellerWorkspaceId = React.useMemo(
    () =>
      isDistributorFlow ? selectedPrincipal?.principalWorkspaceId : workspaceId,
    [isDistributorFlow, selectedPrincipal, workspaceId]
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
      resetPageNo();
    }
  }, [refreshing]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters]);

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
        sortBy: sortField.field,
        sortDirection: sortField.direction,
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
      },
    });
  }, [appliedFilters, pageNo, dateRange?.startDate, dateRange?.endDate]);

  const renderItem = React.useCallback(
    ({ item }: { item: OrderData }) => {
      return (
        <LatestOrderCard
          orderItem={item}
          onPress={navigate}
          isLatest={false}
          selectedIds={selectedIds}
          isSelectable={true}
        />
      );
    },
    [selectedIds]
  );

  return pageNo === 1 && config?.loading ? (
    <ListShimmerLoader
      paddingTop={10}
      height={ACTUAL_HEIGHT * 0.19}
      width={ACTUAL_WIDTH * 0.94}
      shimmerStyle={[globalStyles.mV6]}
    />
  ) : (
    <FlashList
      data={ordersData}
      estimatedItemSize={200}
      contentContainerStyle={{
        paddingHorizontal: 12,
        paddingTop: 10,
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
      extraData={selectedIds}
    />
  );
};
