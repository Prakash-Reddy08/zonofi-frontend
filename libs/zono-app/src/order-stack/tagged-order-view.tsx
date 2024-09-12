import { FlashList } from '@shopify/flash-list/src';
import {
  FilterInputs,
  ListInputItemOptions,
  OrderData,
  getIsDistributorFlow,
  getSelectedFilterIds,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useListOrdersMutation,
  useOrdersFiltersMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { RefreshControl } from 'react-native';
import { SVGS } from '../assets';
import { LatestOrderCard } from '../bottom-navigation-stack';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { usePagination } from '../helpers';
import { colors, globalStyles } from '../styles';
import { DateRange } from '../types';
interface TaggedOrderViewProps {
  navigate: (orderId: string, customerId?: string) => void;
  dateRange: DateRange;
  selectedIds?: string[];
  appliedFilters: FilterInputs;
}

export const TaggedOrderView: React.FC<TaggedOrderViewProps> = ({
  navigate,
  dateRange,
  selectedIds = [],
  appliedFilters,
}) => {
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
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const sortField = appliedFilters?.sortField;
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

  const customerWorkspaceId = React.useMemo(
    () => (isDistributorFlow ? selectedPrincipal?.workspaceId : ''),
    [isDistributorFlow, selectedPrincipal]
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

  const divisionIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.divisions
  );
  const headDivisionIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.headDivision
  );
  const cfaIds = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.orderStatus
  );

  const customerIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.customers
  );
  const importSource = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.importSource
  )[0];

  React.useEffect(() => {
    fetchOrderFilters({
      workspaceId: sellerWorkspaceId,
      customerId: customerId,
      startDate: moment(dateRange?.startDate?.toString()).format().toString(),
      endDate: moment(dateRange?.endDate?.toString()).format().toString(),
      filterModel: {
        divisionIds,
        headDivisionIds,
        cfaIds,
        status,
        customerIds,
        importSource,
      },
    });
  }, []);

  React.useEffect(() => {
    fetchOrders({
      params: {
        customerWorkspaceId: customerWorkspaceId,
        workspaceId: sellerWorkspaceId,
      },
      body: {
        workspaceId: sellerWorkspaceId,
        customerId: '',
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
          headDivisionIds,
          status,
          divisionIds,
          customerIds,
          importSource,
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
          onDownloadPress={() => {}}
          containerStyles={[globalStyles.pV12, globalStyles.mV4]}
          isShowCustomerName={false}
          selectedIds={selectedIds}
          isSelectable={true}
        />
      );
    },
    [selectedIds]
  );

  return pageNo === 1 && config?.loading ? (
    <ListShimmerLoader paddingTop={10} />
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
