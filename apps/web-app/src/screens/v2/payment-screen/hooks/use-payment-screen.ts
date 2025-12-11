import {
  getCustomerInvite,
  Payment,
  PaymentsRequest,
  PaymentStatusNames,
  useAppSelector,
  useLazyGetPaymentListQuery,
} from '@zonofi/zono-money-store';
import { startCase } from 'lodash';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useUrlDateRange } from '@zonofi/seller-hub/hooks/use-url-date-range';
import { useCustomDateRange } from '@zonofi/seller-hub/hooks/use-custom-date-range';
import moment from 'moment';
import { isToday, isYesterday } from '@zonofi/zono-money-whatsapp-stack';
const PAGE_SIZE = 10;

export const usePaymentScreen = () => {
  const inviteData = useAppSelector(getCustomerInvite);

  const lastItemRef = useRef<null | HTMLDivElement>(null);
  const debounceTimerRef = useRef<any>(null);
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();
  const [pageNo, setPageNo] = useState(1);
  const [searchKey, setSearchKey] = useState('');
  const [debouncedSearchKey, setDebouncedSearchKey] = useState('');
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [paymentList, setPaymentList] = useState<Payment[]>([]);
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
  const [filterPage, setFilterPage] = useState<string>('');
  const [getPaymentsListAPI, getPaymentsListAPIResponse] =
    useLazyGetPaymentListQuery();

  const isLoading = getPaymentsListAPIResponse?.isFetching && pageNo === 1;
  const statusChips = useMemo(() => {
    return [
      {
        label: 'All',
        value: '',
        onClick: () => {
          setAppliedStatusFilter('');
        },
      },
      ...Object.entries(PaymentStatusNames).map(([key, value]) => ({
        label: startCase(value),
        value: key,
        onClick: () => {
          setAppliedStatusFilter(key);
        },
      })),
    ];
  }, []);
  const openFiltersDrawer = (filterPage: string) => {
    setFilterPage(filterPage);
  };
  const memoizedRange = useMemo(
    () => ({
      startDate: appliedDateRange?.startDate,
      endDate: appliedDateRange?.endDate,
    }),
    [appliedDateRange?.startDate, appliedDateRange?.endDate]
  );
  const appliedFilters = useMemo(() => {
    const isAppliedDateToday = isToday(
      memoizedRange.startDate,
      memoizedRange.endDate
    );
    const isAppliedDateYesterday = isYesterday(
      memoizedRange.startDate,
      memoizedRange.endDate
    );

    const dateFilter = isAppliedDateToday
      ? 'Today'
      : isAppliedDateYesterday
        ? 'Yesterday'
        : `${moment(memoizedRange.startDate).format('DD-MM-YYYY')} to ${moment(memoizedRange.endDate).format('DD-MM-YYYY')}`;
    return [dateFilter];
  }, [memoizedRange]);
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
      setPaymentList([]);
      setIsEmpty(false);
    }
  }, [debouncedSearchKey, appliedStatusFilter]);

  useEffect(() => {
    setError({
      show: false,
      code: null,
      message: '',
    });

    const params: PaymentsRequest = {
      sellerWorkspaceId: inviteData?.seller?.workspaceId,
      inviteIds: inviteData?.inviteId,
      pageNo: pageNo,
      pageSize: PAGE_SIZE,
      ...(appliedStatusFilter ? { status: appliedStatusFilter } : {}),
      startDate: moment(memoizedRange?.startDate)
        .startOf('day')
        .format('YYYY-MM-DD HH:mm:ss'),
      endDate: moment(memoizedRange?.endDate)
        .endOf('day')
        .format('YYYY-MM-DD HH:mm:ss'),
    };

    if (debouncedSearchKey) {
      params.searchKey = debouncedSearchKey;
    }

    getPaymentsListAPI(params);
  }, [
    pageNo,
    debouncedSearchKey,
    appliedStatusFilter,
    inviteData,
    getPaymentsListAPI,
    memoizedRange?.startDate?.getTime(),
    memoizedRange?.endDate?.getTime(),
  ]);

  useEffect(() => {
    if (getPaymentsListAPIResponse?.isSuccess) {
      const responseData = getPaymentsListAPIResponse.data;
      const newInvoices = responseData?.payments || [];
      const page = getPaymentsListAPIResponse.originalArgs.pageNo || 1;

      if (newInvoices.length === 0) {
        if (page === 1) {
          setIsEmpty(true);
          setPaymentList([]);
        }
        setIsPageLoading(false);
        return;
      }

      setPaymentList((prevList) => {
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

    if (getPaymentsListAPIResponse?.isError) {
      setIsPageLoading(false);
      const errorData = getPaymentsListAPIResponse.error as any;
      setError({
        show: true,
        code: errorData?.status || null,
        message: errorData?.data?.message || 'An error occurred',
      });
    }
  }, [getPaymentsListAPIResponse]);

  const onScroll = useCallback(() => {
    if (!lastItemRef?.current) return;

    const elementInViewport = (element: HTMLDivElement) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom - 10 <= window.innerHeight;
    };

    const reachedBottom = elementInViewport(lastItemRef.current);

    if (
      reachedBottom &&
      !getPaymentsListAPIResponse?.isLoading &&
      !isPageLoading
    ) {
      // Check if we've reached the end
      const hasMoreData =
        getPaymentsListAPIResponse?.data?.endRecord <
        getPaymentsListAPIResponse?.data?.total;

      if (hasMoreData) {
        setIsPageLoading(true);
        setPageNo((prev) => prev + 1);
      }
    }
  }, [
    getPaymentsListAPIResponse?.isLoading,
    getPaymentsListAPIResponse?.data?.endRecord,
    getPaymentsListAPIResponse?.data?.total,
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
    paymentList,
    isEmpty,
    setIsEmpty,
    error,
    setError,
    isLoading,
    pageNo,
    setPageNo,
    onScroll,
    lastItemRef,
    getPaymentsListAPIResponse,
    isPageLoading,
    statusChips,
    appliedStatusFilter,
    filterPage,
    setFilterPage,
    openFiltersDrawer,
    appliedDateRange,
    applyNewDateRange,
    appliedFilters,
  };
};
