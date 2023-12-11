import {
  ListInputItemOptions,
  OrderData,
  OrderInvoice,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useListOrdersMutation,
  useOrdersFiltersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { getSelectedFilterIds, usePagination } from '../helpers';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { colors, globalStyles } from '../styles';
import { LatestOrderCard } from './latest-order-card';
import _ from 'lodash';
import { EmptyStateView, Toast } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InvoiceDownloadModal } from '../order-stack';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';

interface OrdersViewProps {
  navigate: (id: number) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ navigate }) => {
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
  const appliedFilters = useAppSelector(getAppliedFilters);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const sortField = appliedFilters?.sortField;
  const pageSize = 20;
  const dateSelectionRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [ordersData, setOrdersData] = useState<OrderData[]>([]);
  const [selectedOrder, setSelectedOrder] = React.useState<{
    id: string;
    invoices: OrderInvoice[];
    refNumber: string;
  }>();

  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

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
  const cfaIds = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.orderStatus
  );

  React.useEffect(() => {
    fetchOrderFilters({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      customerId: selectedPrincipal?.inviteId,
      includeCFA: true,
      includeDivision: true,
      includeProductInfo: true,
      startDate: moment(dateSelectionRange?.startDate?.toString()).format(
        'YYYY-MM-DD'
      ),
      endDate: moment(dateSelectionRange?.endDate?.toString()).format(
        'YYYY-MM-DD'
      ),
    });
  }, []);

  React.useEffect(() => {
    fetchOrders({
      params: {
        customerWorkspaceId: selectedPrincipal.workspaceId,
        workspaceId: selectedPrincipal.principalWorkspaceId,
      },
      body: {
        workspaceId: selectedPrincipal.principalWorkspaceId,
        customerId: selectedPrincipal.inviteId,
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
        startDate: moment(dateSelectionRange?.startDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate?.toString()).format(
          'YYYY-MM-DD'
        ),
        filterModel: { cfaIds, divisionIds, status },
      },
    });
  }, [appliedFilters, pageNo]);

  const onOrderDownload = (item: OrderData) => {
    setSelectedOrder({
      id: item?.id?.toString(),
      refNumber: item?.orderMetaData?.refOrderNumber,
      invoices: item?.invoiceSummary?.invoices,
    });
    showInvoiceDownloadModal();
  };

  const renderItem = React.useCallback(({ item }) => {
    return (
      <LatestOrderCard
        orderItem={item}
        onPress={navigate}
        isLatest={false}
        onDownloadPress={() => onOrderDownload(item)}
      />
    );
  }, []);

  return pageNo === 1 && config?.loading ? (
    <ActivityIndicator
      color={colors['lightTheme'].grey75Opacity}
      size={'large'}
      style={[globalStyles.height100]}
    />
  ) : (
    <React.Fragment>
      <FlashList
        data={ordersData}
        estimatedItemSize={200}
        contentContainerStyle={{ paddingHorizontal: 12 }}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.2}
        ListEmptyComponent={() =>
          ordersResponse.isUninitialized || ordersResponse.isLoading ? (
            !_.isEmpty(ordersData) && (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={"Sorry! We coundn't find any orders"}
              />
            )
          ) : (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={"Sorry! We coundn't find any orders"}
            />
          )
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        invoices={selectedOrder?.invoices}
        orderNo={selectedOrder?.refNumber}
        variant={'order'}
        selectedId={selectedOrder?.id}
        summaryFileName={selectedOrder?.refNumber}
      />
      <Toast />
    </React.Fragment>
  );
};
