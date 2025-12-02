import {
  getCustomerInvite,
  Invoice,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/zono-money-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export const useInvoiceScreen = () => {
  const inviteData = useAppSelector(getCustomerInvite);

  const lastItemRef = useRef<null | HTMLDivElement>(null);
  const [pageNo, setPageNo] = useState(1);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<any[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [searchKey, setSearchKey] = useState('');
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

  const isLoading = useMemo(() => {
    return getInvoiceListAPIResponse?.isLoading && pageNo === 1;
  }, [getInvoiceListAPIResponse, pageNo]);

  const getInvoicesList = (isPageChange?: boolean) => {
    setError({
      show: false,
      code: null,
      message: '',
    });
    if (
      isPageChange &&
      getInvoiceListAPIResponse?.isSuccess &&
      getInvoiceListAPIResponse?.data?.endRecord >=
        getInvoiceListAPIResponse?.data?.total
    ) {
      return;
    }
    getInvoiceListAPI({
      workspaceId: inviteData?.seller?.workspaceId,
      inviteId: inviteData?.inviteId,
    });
  };

  const onScroll = useCallback(() => {
    if (lastItemRef && lastItemRef?.current) {
      const elementInViewport = (element) => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();

        return rect.bottom - 10 <= window.innerHeight;
      };
      const reachedBottom = elementInViewport(lastItemRef?.current);
      if (
        reachedBottom &&
        !getInvoiceListAPIResponse?.isLoading &&
        !isPageLoading
      ) {
        console.log('reached');
        setPageNo(pageNo + 1);
        setIsPageLoading(true);
      }
    }
  }, [
    lastItemRef,
    getInvoiceListAPIResponse?.isLoading,
    isPageLoading,
    pageNo,
  ]);

  useEffect(() => {
    getInvoicesList(true);
  }, [pageNo]);

  useEffect(() => {
    if (searchKey?.length !== 0) {
      setSelectedFilters([]);
      setPageNo(1);
    } else {
      setIsEmpty(false);
      setInvoiceList([]);
      getInvoicesList();
    }
  }, [searchKey]);

  useEffect(() => {
    setPageNo(1);
    setIsEmpty(false);
    setInvoiceList([]);
    getInvoicesList();
  }, [selectedFilters]);

  useEffect(() => {
    if (
      getInvoiceListAPIResponse?.isSuccess &&
      getInvoiceListAPIResponse?.data?.invoices?.length !== 0
    ) {
      setInvoiceList(getInvoiceListAPIResponse?.data?.invoices);
    }
  }, [getInvoiceListAPIResponse]);

  return {
    showSearch,
    setShowSearch,
    searchKey,
    setSearchKey,
    filters: [],
    selectedFilters,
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
  };
};
