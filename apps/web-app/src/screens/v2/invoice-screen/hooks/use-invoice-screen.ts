import {
  dispatch,
  getCustomerInvite,
  Invoice,
  InvoiceListRequest,
  InvoiceStatusNames,
  updateIsSideDrawerOpen,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/zono-money-store';
import { startCase } from 'lodash';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const PAGE_SIZE = 10;

export const useInvoiceScreen = () => {
  const inviteData = useAppSelector(getCustomerInvite);

  const lastItemRef = useRef<null | HTMLDivElement>(null);
  const debounceTimerRef = useRef<any>(null);

  const [pageNo, setPageNo] = useState(1);
  const [searchKey, setSearchKey] = useState('');
  const [debouncedSearchKey, setDebouncedSearchKey] = useState('');
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<any[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [appliedStatusFilter, setAppliedStatusFilter] = useState<string>('');
  const [error, setError] = useState({
    show: false,
    code: null,
    message: null,
  });
  const [showToastError, setShowToastError] = useState({
    show: false,
    message: '',
  });

  const [getInvoiceListAPI, getInvoiceListAPIResponse] =
    useLazyGetInvoiceListQuery();

  const isLoading = getInvoiceListAPIResponse?.isFetching && pageNo === 1;
  const statusChips = useMemo(() => {
    return [
      {
        label: 'All',
        value: '',
        onClick: () => {
          setAppliedStatusFilter('');
        },
      },
      ...Object.entries(InvoiceStatusNames).map(([key, value]) => ({
        label: startCase(value),
        value: key,
        onClick: () => {
          setAppliedStatusFilter(key);
        },
      })),
    ];
  }, []);
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      setDebouncedSearchKey(searchKey);
    }, 500);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchKey]);

  useEffect(() => {
    if (pageNo !== 1) {
      setPageNo(1);
      setInvoiceList([]);
      setIsEmpty(false);
    }
  }, [debouncedSearchKey, appliedStatusFilter]);
  console.log('getInvoiceListAPIResponse', getInvoiceListAPIResponse);
  useEffect(() => {
    setError({
      show: false,
      code: null,
      message: '',
    });

    const params: InvoiceListRequest = {
      workspaceId: inviteData?.seller?.workspaceId,
      inviteId: inviteData?.inviteId,
      pageNo: pageNo,
      pageSize: PAGE_SIZE,
      invoiceStatus: [appliedStatusFilter],
    };

    if (debouncedSearchKey) {
      params.searchKey = debouncedSearchKey;
    }

    getInvoiceListAPI(params);
  }, [
    pageNo,
    debouncedSearchKey,
    appliedStatusFilter,
    inviteData?.seller?.workspaceId,
    inviteData?.inviteId,
  ]);

  useEffect(() => {
    if (getInvoiceListAPIResponse?.isSuccess) {
      const responseData = getInvoiceListAPIResponse.data;
      const newInvoices = responseData?.invoices || [];
      const page = getInvoiceListAPIResponse.originalArgs.pageNo || 1;

      if (newInvoices.length === 0) {
        if (page === 1) {
          setIsEmpty(true);
          setInvoiceList([]);
        }
        setIsPageLoading(false);
        return;
      }

      setInvoiceList((prevList) => {
        // Page 1: Replace list
        if (page === 1) {
          return newInvoices;
        }

        // Page 2+: Append only if not already present
        const existingIds = new Set(prevList.map((inv) => inv.id));
        const uniqueNewInvoices = newInvoices.filter(
          (inv) => !existingIds.has(inv.id)
        );

        return [...prevList, ...uniqueNewInvoices];
      });

      setIsEmpty(false);
      setIsPageLoading(false);
    }

    if (getInvoiceListAPIResponse?.isError) {
      setIsPageLoading(false);
      const errorData = getInvoiceListAPIResponse.error as any;
      setError({
        show: true,
        code: errorData?.status || null,
        message: errorData?.data?.message || 'An error occurred',
      });
    }
  }, [
    getInvoiceListAPIResponse?.isSuccess,
    getInvoiceListAPIResponse?.isError,
    getInvoiceListAPIResponse?.data,
    getInvoiceListAPIResponse?.error,
  ]);

  const onScroll = useCallback(() => {
    if (!lastItemRef?.current) return;

    const elementInViewport = (element: HTMLDivElement) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom - 10 <= window.innerHeight;
    };

    const reachedBottom = elementInViewport(lastItemRef.current);

    if (
      reachedBottom &&
      !getInvoiceListAPIResponse?.isLoading &&
      !isPageLoading
    ) {
      // Check if we've reached the end
      const hasMoreData =
        getInvoiceListAPIResponse?.data?.endRecord <
        getInvoiceListAPIResponse?.data?.totalInvoices;

      if (hasMoreData) {
        setIsPageLoading(true);
        setPageNo((prev) => prev + 1);
      }
    }
  }, [
    getInvoiceListAPIResponse?.isLoading,
    getInvoiceListAPIResponse?.data?.endRecord,
    getInvoiceListAPIResponse?.data?.totalInvoices,
    isPageLoading,
  ]);

  return {
    showSearch,
    setShowSearch,
    searchKey,
    setSearchKey,
    filters: [],
    selectedFilters,
    setSelectedFilters,
    invoiceList,
    isEmpty,
    setIsEmpty,
    error,
    setError,
    isLoading,
    pageNo,
    setPageNo,
    onScroll,
    lastItemRef,
    getInvoiceListAPIResponse,
    isPageLoading,
    statusChips,
    appliedStatusFilter,
  };
};
