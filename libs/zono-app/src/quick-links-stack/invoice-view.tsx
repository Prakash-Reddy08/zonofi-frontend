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
  useGetInvoicesMutation,
  ListInputItemOptions,
  getSelectedFilterIds,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _, { isEmpty } from 'lodash';
import { globalStyles } from '../styles';
import { ActivityIndicator, RefreshControl, View } from 'react-native';
import { InvoiceInfoCard } from './invoice-info-card';
import { EmptyStateView, ListShimmerLoader } from '../common';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';

interface InvoiceViewProps {
  dateRange: DateRange;
  paddingTop?: number;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({
  paddingTop,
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

  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetch, response] = useGetInvoicesMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [invoiceList, setInvoiceList] = useState<Invoice[]>();

  useEffect(() => {
    const invoiceStatusFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.invoiceStatus
    );
    fetch({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      inviteId: selectedPrincipal?.inviteId,
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      invoiceStatus: invoiceStatusFilter?.length ? invoiceStatusFilter[0] : '',
      pageNo: pageNo,
      pageSize: 20,
      sortBy: 'invoiceDate',
      sortDirection: 'DESC',
    });
  }, [dateRange, appliedFilters, pageNo]);

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters]);

  useEffect(() => {
    paginate(response, response?.data?.invoices, () => {});
  }, [response]);

  const handleEndReached = () => {
    if (!_.isEmpty(response?.data?.invoices)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (!config.loading && !config.paginatedLoading && response?.data) {
      if (pageNo === 1) {
        setInvoiceList(response?.data?.invoices);
      } else {
        setInvoiceList((prevData) => [
          ...prevData,
          ...(response?.data?.invoices || []),
        ]);
      }
    }
  }, [response, config]);

  const renderItem = React.useCallback(({ item, index }) => {
    return <InvoiceInfoCard key={index} item={item} />;
  }, []);

  return isEmpty(invoiceList) && config.loading ? (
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
