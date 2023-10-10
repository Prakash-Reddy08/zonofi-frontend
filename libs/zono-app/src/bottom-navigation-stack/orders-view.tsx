import {
  ListInputItemOptions,
  OrderData,
  OrderInvoice,
  RecentSearchTypes,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyDownloadOrderDetailsQuery,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useEffect } from 'react';
import { downloadCSVFile, getSelectedFilterIds } from '../helpers';
import { ActivityIndicator, FlatList } from 'react-native';
import { colors, globalStyles } from '../styles';
import { LatestOrderCard } from './latest-order-card';
import { SortField } from '../constants';
import _ from 'lodash';
import { SearchView } from '../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { InvoiceDownloadModal } from '../order-stack';

interface OrdersViewProps {
  sortField: SortField;
  searchView?: boolean;
  navigate: (id: number) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  sortField,
  searchView = false,
  navigate,
}) => {
  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [downloadOrderSummary, downloadOrderSummaryResponse] =
    useLazyDownloadOrderDetailsQuery();

  const [pageNo, setPageNo] = React.useState(1);
  const searchTerm = useAppSelector(getSearchKey);
  const pageSize = 20;
  const dateSelectionRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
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

  const handleEndReached = () => {
    if (
      !_.isEmpty(ordersResponse?.data) &&
      searchTerm === '' &&
      Object.keys(appliedFilters)?.length === 0
    ) {
      setPageNo(pageNo + 1);
    }
  };

  useEffect(() => {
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
      dispatchFilters: Object.keys(appliedFilters)?.length === 0 ? true : false,
    });
  }, [appliedFilters, selectedPrincipal, pageNo, searchTerm, sortField]);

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
    />;
  }

  return pageNo === 1 && ordersResponse?.isLoading ? (
    <ActivityIndicator
      color={colors['lightTheme'].grey75Opacity}
      size={'large'}
      style={[globalStyles.height100]}
    />
  ) : (
    <React.Fragment>
      <FlatList
        data={ordersResponse?.data?.order ?? []}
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
