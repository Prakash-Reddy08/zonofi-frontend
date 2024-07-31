import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView } from 'react-native';
import {
  Invoice,
  getAppliedFilters,
  getCurrentChannel,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { FlashList } from '@shopify/flash-list/src';
import {
  DateRange,
  EmptyStateView,
  InvoiceInfoCard,
  ListShimmerLoader,
  SVGS,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';

interface PaymentInvoiceViewProps {
  dateRange: DateRange;
  paddingTop?: number;
  screen?: string;
  onAllItemsUpdate: (items: Invoice[]) => void;
  onTotalInvoicesUpdate?: (totalInvoices: number) => void;
  requiredThirdSection?: boolean;
  shimmerWidth?: number;
  shimmerHeight?: number;
}

export const PaymentInvoiceView: React.FC<PaymentInvoiceViewProps> = ({
  paddingTop = 0,
  dateRange,
  screen = '',
  onAllItemsUpdate,
  onTotalInvoicesUpdate = () => {},
  requiredThirdSection,
  shimmerWidth,
  shimmerHeight,
}) => {
  const [refreshing, setRefreshing] = useState(false);
  const channel = useAppSelector(getCurrentChannel);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [loading, setLoading] = useState(false);
  const [lastPageNo, setLastPageNo] = useState<number | null>(null);
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);

  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const sortField = appliedFilters?.sortField;

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const [allItems, setAllItems] = useState<Invoice[]>([]);

  useEffect(() => {
    setLoading(true);
    if (searchKey?.length > 2) {
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        inviteId: channel.customerId,
        searchKey: searchKey,
      }).finally(() => {
        setLoading(false);
      });
    } else {
      fetchInvoiceList();
    }
  }, [dateRange, pageNo, searchKey]);

  const fetchInvoiceList = useCallback(() => {
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortField?.field || 'createdDate',
      sortDirection: 'DESC',
      inviteId: channel.customerId,
    }).finally(() => {
      setLoading(false);
    });
  }, [
    dateRange,
    pageNo,
    sortField,
    selectedPrincipal,
    workspaceId,
    channel,
    fetchInvoice,
  ]);

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters, searchKey.length === 0]);

  useEffect(() => {
    paginate(
      fetchInvoiceResponse,
      fetchInvoiceResponse?.data?.invoices,
      () => {}
    );
  }, [fetchInvoiceResponse]);

  useEffect(() => {
    if (
      fetchInvoiceResponse?.isSuccess &&
      fetchInvoiceResponse?.data?.invoices
    ) {
      const newInvoices = fetchInvoiceResponse.data.invoices.map((invoice) => ({
        ...invoice,
        isSelected: allItems.some(
          (existingItem) => existingItem.id === invoice.id
        ),
      }));
      if (searchKey?.length > 2) {
        setInvoiceList(newInvoices);
      } else if (
        !config.loading &&
        !config.paginatedLoading &&
        !fetchInvoiceResponse.isFetching
      ) {
        const currentPageNo = fetchInvoiceResponse?.originalArgs?.pageNo;

        setInvoiceList((prevData) => {
          if (currentPageNo === 1) {
            return newInvoices;
          } else {
            if (currentPageNo !== lastPageNo) {
              return [...prevData, ...newInvoices];
            } else {
              return prevData;
            }
          }
        });
        setLastPageNo(currentPageNo);
      }
      onTotalInvoicesUpdate(fetchInvoiceResponse?.data?.totalInvoices);
    }
  }, [
    fetchInvoiceResponse,
    appliedFilters,
    config,
    searchKey,
    allItems,
  ]);

  const handleEndReached = useCallback(() => {
    if (!isEmpty(fetchInvoiceResponse?.data?.invoices)) {
      nextPage();
    }
  }, [fetchInvoiceResponse, nextPage]);

  const onPaymentInvoicePress = useCallback(
    (item: Invoice) => {
      setAllItems((prevItems) => {
        const itemExists = prevItems.some(
          (existingItem) => existingItem.id === item.id
        );
        const updatedItems = itemExists
          ? prevItems.filter((existingItem) => existingItem.id !== item.id)
          : [...prevItems, item];

        setInvoiceList((prevList) =>
          prevList.map((invoice) => ({
            ...invoice,
            isSelected: updatedItems.some(
              (existingItem) => existingItem.id === invoice.id
            ),
          }))
        );
        onAllItemsUpdate(updatedItems);
        return updatedItems;
      });
    },
    [onAllItemsUpdate]
  );

  const renderItem = useMemo(
    () =>
      ({ item }: { item: Invoice }) =>
        (
          <InvoiceInfoCard
            key={item.id}
            item={item}
            screen={screen}
            onPaymentInvoicePress={onPaymentInvoicePress}
            requiredThirdSection={requiredThirdSection}
          />
        ),
    [screen, onPaymentInvoicePress]
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.flex1]}
    >
      {pageNo === 1 && loading ? (
        <ListShimmerLoader
          paddingTop={paddingTop}
          height={shimmerHeight}
          width={shimmerWidth}
        />
      ) : (
        <FlashList
          data={invoiceList}
          estimatedItemSize={90}
          renderItem={renderItem}
          ListFooterComponent={
            config.paginatedLoading && <ActivityIndicator size={'small'} />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: paddingTop,
            ...globalStyles.pH12,
            ...globalStyles.pB80,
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
          onEndReachedThreshold={0.2}
          onEndReached={handleEndReached}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </ScrollView>
  );
};
