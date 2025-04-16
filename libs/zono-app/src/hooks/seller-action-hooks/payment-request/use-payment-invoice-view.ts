import { useState, useEffect, useCallback } from 'react';
import {
  Invoice,
  getCurrentChannel,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { useFocusEffect } from '@react-navigation/native';
import { DateRangeInString } from '../../../types';
import { usePagination } from '../../../helpers';

export const usePaymentInvoiceView = (
  dateRange?: DateRangeInString,
  screen: string = '',
  onTotalInvoicesUpdate: (total: number) => void = () => {},
  filterPending?: boolean,
  customer_Id?: string
) => {
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>();
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);

  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const channel = useAppSelector(getCurrentChannel);

  const fetchInvoiceList = useCallback(() => {
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      pageNo,
      pageSize: 20,
      sortBy: screen === 'payment' ? 'createdDate' : 'dueDate',
      sortDirection: screen === 'payment' ? 'DESC' : 'ASC',
      inviteId: customer_Id ? customer_Id : channel?.customerId,
      ...(screen === 'payment' && {
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      }),
    }).finally(() => {
      setLoading(false);
    });
  }, [screen, pageNo, dateRange]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setLoading(true);
    fetchInvoiceList();
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (searchKey && searchKey?.length > 2) {
        fetchInvoice({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          inviteId: customer_Id ? customer_Id : channel?.customerId,
          searchKey,
        }).finally(() => {
          setLoading(false);
        });
      } else {
        fetchInvoiceList();
      }
    }, [dateRange, pageNo, searchKey])
  );

  useEffect(() => {
    setLoading(true);
    resetPageNo();
  }, [dateRange, searchKey]);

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
      let newInvoices = fetchInvoiceResponse.data.invoices;

      if (filterPending) {
        newInvoices = newInvoices.filter(
          (invoice) =>
            invoice.invoiceStatus === 'P' || invoice.invoiceStatus === 'PP'
        );
      }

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
            }
            return prevData;
          }
        });
        setLastPageNo(currentPageNo);
        onTotalInvoicesUpdate(fetchInvoiceResponse?.data?.totalInvoices);
      }
    }
  }, [fetchInvoiceResponse, config, searchKey, filterPending]);

  const handleEndReached = useCallback(() => {
    if (!isEmpty(fetchInvoiceResponse?.data?.invoices)) {
      nextPage();
    }
  }, [fetchInvoiceResponse, nextPage]);

  return {
    invoiceList,
    loading,
    refreshing,
    pageNo,
    config,
    onRefresh,
    handleEndReached,
  };
};
