import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { ActivityIndicator, RefreshControl, ScrollView } from 'react-native';
import {
  Invoice,
  dispatch,
  getAllSelectedItems,
  getCurrentChannel,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateAllSelectedItem,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { FlashList } from '@shopify/flash-list/src';
import { DateRangeInString } from '../../types';
import { usePagination } from '../../helpers';
import { InvoiceInfoCard } from '../../quick-links-stack';
import { globalStyles } from '../../styles';
import { EmptyStateView, ListShimmerLoader } from '../../common';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';

interface PaymentInvoiceViewProps {
  dateRange?: DateRangeInString;
  paddingTop?: number;
  screen?: string;
  onTotalInvoicesUpdate?: (totalInvoices: number) => void;
  requiredThirdSection?: React.ReactNode;
  shimmerWidth?: number;
  shimmerHeight?: number;
}

export const PaymentInvoiceView: React.FC<PaymentInvoiceViewProps> = ({
  paddingTop = 0,
  dateRange,
  screen = '',
  onTotalInvoicesUpdate = () => {},
  requiredThirdSection,
  shimmerWidth,
  shimmerHeight,
}) => {
  const [refreshing, setRefreshing] = useState(false);
  const channel = useAppSelector(getCurrentChannel);
  const [loading, setLoading] = useState(false);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>();
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const fetchInvoiceList = useCallback(() => {
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      pageNo: pageNo,
      pageSize: 20,
      sortBy: screen === 'payment' ? 'createdDate' : 'dueDate',
      sortDirection: screen === 'payment' ? 'DESC' : 'ASC',
      inviteId: channel?.customerId,
      ...(screen === 'payment' && {
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      }),
    }).finally(() => {
      setLoading(false);
    });
  }, [screen, pageNo, selectedPrincipal, workspaceId, channel, fetchInvoice]);

  useEffect(() => {
    setLoading(true);
    if (searchKey && searchKey?.length > 2) {
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        inviteId: channel?.customerId,
        searchKey: searchKey,
      }).finally(() => {
        setLoading(false);
      });
    } else {
      fetchInvoiceList();
    }
  }, [dateRange, pageNo, searchKey]);

  useEffect(() => {
    resetPageNo();
  }, [dateRange, searchKey?.length === 0]);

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
      const newInvoices = fetchInvoiceResponse.data.invoices;

      if (searchKey && searchKey?.length > 2) {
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
        onTotalInvoicesUpdate(fetchInvoiceResponse?.data?.totalInvoices);
      }
    }
  }, [fetchInvoiceResponse, config, searchKey, allSelectedItems]);

  const handleEndReached = useCallback(() => {
    if (!isEmpty(fetchInvoiceResponse?.data?.invoices)) {
      nextPage();
    }
  }, [fetchInvoiceResponse, nextPage]);

  const renderItem = useMemo(
    () =>
      ({ item }: { item: Invoice }) =>
        (
          <InvoiceInfoCard
            key={item.id}
            item={item}
            screen={'payment'}
            onPaymentInvoicePress={(item: Invoice) => {
              dispatch(updateAllSelectedItem(item));
            }}
            requiredThirdSection={requiredThirdSection}
          />
        ),
    [screen, requiredThirdSection]
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.flex1]}
      keyboardShouldPersistTaps="handled"
    >
      {pageNo === 1 && loading ? (
        <ListShimmerLoader
          paddingTop={paddingTop}
          height={shimmerHeight}
          width={shimmerWidth}
        />
      ) : (
        <FlashList
          keyboardShouldPersistTaps="handled"
          data={invoiceList}
          estimatedItemSize={90}
          renderItem={renderItem}
          ListFooterComponent={
            config.paginatedLoading ? (
              <ActivityIndicator size={'small'} />
            ) : null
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
              headerText={Strings.NO_INVOICES_FOUND}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          onEndReachedThreshold={0.2}
          onEndReached={handleEndReached}
        />
      )}
    </ScrollView>
  );
};
