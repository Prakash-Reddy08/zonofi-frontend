import React, { useEffect, useState } from 'react';
import { DateRange } from '../types';
import { usePagination } from '../helpers';
import {
  Invoice,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  ListInputItemOptions,
  getSelectedFilterIds,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { globalStyles } from '../styles';
import { ActivityIndicator, RefreshControl } from 'react-native';
import { InvoiceInfoCard } from './invoice-info-card';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';

interface InvoiceViewProps {
  dateRange: DateRange;
  paddingTop?: number;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({
  paddingTop = 0,
  dateRange,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [loading, setLoading] = useState(false);
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [lastPageNo, setLastPageNo] = useState(null);

  const [invoiceList, setInvoiceList] = useState<Invoice[]>();

  useEffect(() => {
    setLoading(true);
    const invoiceStatusFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.invoiceStatus
    );

    const inviteIdFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.cfaPrincipalCustomers
    );

    fetchInvoiceList(invoiceStatusFilter, inviteIdFilter);
  }, [dateRange, appliedFilters, pageNo]);

  const fetchInvoiceList = (
    invoiceStatusFilter: string | any[],
    inviteIdFilter: string | any[]
  ) => {
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      invoiceStatus: invoiceStatusFilter?.length ? invoiceStatusFilter[0] : '',
      inviteId: inviteIdFilter?.[0] || selectedPrincipal?.inviteId || '',
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      pageNo: pageNo,
      pageSize: 20,
      sortBy: 'invoiceDate',
      sortDirection: 'DESC',
    }).then(() => {
      setLoading(false);
    });
  };

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters]);

  useEffect(() => {
    paginate(
      fetchInvoiceResponse,
      fetchInvoiceResponse?.data?.invoices,
      () => {}
    );
  }, [fetchInvoiceResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !fetchInvoiceResponse.isFetching &&
      fetchInvoiceResponse?.data?.invoices
    ) {
      const currentPageNo = fetchInvoiceResponse?.originalArgs?.pageNo;

      setInvoiceList((prevData) => {
        if (currentPageNo === 1) {
          return fetchInvoiceResponse?.data?.invoices;
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...fetchInvoiceResponse?.data?.invoices];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [fetchInvoiceResponse, appliedFilters, config]);

  const handleEndReached = () => {
    if (!isEmpty(fetchInvoiceResponse?.data?.invoices)) {
      nextPage();
    }
  };

  const renderItem = React.useCallback(({ item, index }) => {
    return <InvoiceInfoCard key={index} item={item} />;
  }, []);

  return pageNo === 1 && loading ? (
    <ListShimmerLoader paddingTop={paddingTop} />
  ) : (
    <FlashList
      data={invoiceList}
      estimatedItemSize={90}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.2}
      ListFooterComponent={
        config.paginatedLoading && <ActivityIndicator size={'small'} />
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: paddingTop,
        ...globalStyles.pH12,
        ...globalStyles.pB20,
      }}
      ListEmptyComponent={() => (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          headerText="No Invoices Found"
        />
      )}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};
