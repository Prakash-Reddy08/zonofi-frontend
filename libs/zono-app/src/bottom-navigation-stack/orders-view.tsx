import {
  ListInputItemOptions,
  OrderData,
  OrderInvoice,
  RecentSearchTypes,
  SortDirection,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  getSortField,
  getTabsCurrentIndex,
  updateSortField,
  useAppSelector,
  useLazyDownloadOrderDetailsQuery,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  downloadCSVFile,
  getSelectedFilterIds,
  usePagination,
} from '../helpers';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { colors, globalStyles } from '../styles';
import { LatestOrderCard } from './latest-order-card';
import _ from 'lodash';
import { EmptyStateView, SearchView } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InvoiceDownloadModal } from '../order-stack';
import { SVGS } from '../assets';
import { useFocusEffect } from '@react-navigation/native';

interface OrdersViewProps {
  searchView?: boolean;
  navigate: (id: number) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  searchView = false,
  navigate,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [downloadOrderSummary, downloadOrderSummaryResponse] =
    useLazyDownloadOrderDetailsQuery();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const currentIndex = useAppSelector(getTabsCurrentIndex);
  const searchTerm = useAppSelector(getSearchKey);
  const sortField = useAppSelector(getSortField);
  const initialSortField = useMemo(
    () => ({
      field: 'orderDate',
      direction: SortDirection.DESCENDING,
    }),
    []
  );
  const pageSize = 20;
  const dateSelectionRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [ordersData, setOrdersData] = useState<OrderData[]>();
  const [selectedOrder, setSelectedOrder] = React.useState<{
    id: string;
    invoices: OrderInvoice[];
    refNumber: string;
  }>();

  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const hideInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.close();
  }, []);

  useFocusEffect(
    useCallback(() => {
      dispatch(updateSortField(initialSortField));
    }, [])
  );

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      ordersResponse?.data &&
      searchTerm === ''
    ) {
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
  }, [appliedFilters, sortField]);

  useFocusEffect(
    useCallback(() => {
      if (currentIndex === 0) {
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
            filterModel: {
              divisionIds: getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.divisions
              ),
              cfaIds: getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.cfa
              ),
              status: getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.orderStatus
              ),
            },
            searchKeyword: searchTerm,
          },
          dispatchFilters:
            Object.keys(appliedFilters)?.length === 0 ? true : false,
        });
      }
    }, [
      appliedFilters,
      selectedPrincipal,
      pageNo,
      searchTerm,
      sortField,
      currentIndex,
    ])
  );

  const onOrderDownload = (item: OrderData) => {
    setSelectedOrder({
      id: item?.id?.toString(),
      refNumber: item?.orderMetaData?.refOrderNumber,
      invoices: item?.invoiceSummary?.invoices,
    });
    showInvoiceDownloadModal();
  };

  const downloadSummary = () => {
    downloadOrderSummary({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      orderId: selectedOrder?.id,
      customerId: selectedPrincipal?.inviteId,
    });
  };

  useEffect(() => {
    if (
      downloadOrderSummaryResponse?.isSuccess &&
      downloadOrderSummaryResponse?.data
    ) {
      downloadCSVFile(
        selectedOrder?.refNumber,
        downloadOrderSummaryResponse?.data
      );
    }
  }, [downloadOrderSummaryResponse]);

  if (searchView) {
    return (
      <SearchView<OrderData>
        recentSearchType={RecentSearchTypes.ORDERS}
        searchedResponseItems={ordersResponse?.data?.order}
        isLoading={ordersResponse?.isLoading}
        searchListElement={(item: OrderData) => (
          <LatestOrderCard
            orderItem={item}
            onPress={navigate}
            isLatest={false}
            onDownloadPress={() => onOrderDownload(item)}
          />
        )}
      />
    );
  }

  return pageNo === 1 && config?.loading ? (
    <ActivityIndicator
      color={colors['lightTheme'].grey75Opacity}
      size={'large'}
      style={[globalStyles.height100]}
    />
  ) : (
    <React.Fragment>
      <FlatList
        data={ordersData}
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <LatestOrderCard
            orderItem={item}
            onPress={navigate}
            isLatest={false}
            onDownloadPress={() => onOrderDownload(item)}
          />
        )}
        onEndReached={() => handleEndReached()}
        onEndReachedThreshold={0.0001}
        ListEmptyComponent={() => (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={"Sorry! We coundn't find any orders"}
          />
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        onClose={hideInvoiceDownloadModal}
        invoices={selectedOrder?.invoices}
        orderNo={selectedOrder?.refNumber}
        downloadOrderSummary={downloadSummary}
        orderSummaryLoading={downloadOrderSummaryResponse?.isLoading}
        summaryFileName={selectedOrder?.refNumber}
      />
    </React.Fragment>
  );
};
