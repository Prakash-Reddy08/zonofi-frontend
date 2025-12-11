import {
  getCustomerInvite,
  PartyAccountBook,
  SortDirection,
  useAppSelector,
  useLazyGetCustomerLedgerQuery,
} from '@zonofi/zono-money-store';
import { useEffect, useRef, useState } from 'react';

export const useLedgerScreen = () => {
  const inviteData = useAppSelector(getCustomerInvite);
  const lastItemRef = useRef<null | HTMLDivElement>(null);
  const [ledgerList, setLedgerList] = useState<PartyAccountBook[]>([]);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [isEmpty, setIsEmpty] = useState<boolean>(false);
  const [error, setError] = useState({
    show: false,
    code: null,
    message: null,
  });
  const [showToastError, setShowToastError] = useState({
    show: false,
    message: '',
  });

  const [ledgerListAPI, ledgerListAPIResponse] =
    useLazyGetCustomerLedgerQuery();

  const isLedgerLoading = false;

  const onScroll = () => {};

  useEffect(() => {
    ledgerListAPI({
      sellerWorkspaceId: inviteData?.seller?.workspaceId,
      inviteId: inviteData?.inviteId,
      startDate: '2025-11-10',
      endDate: '2025-12-10',
      pageSize: 20,
      pageNo: 1,
      sortDirection: SortDirection.Descending,
    });
  }, []);

  useEffect(() => {
    if (ledgerListAPIResponse?.isSuccess) {
      setLedgerList(ledgerListAPIResponse?.data?.partyAccountBook);
    } else if (ledgerListAPIResponse?.isError) {
      console.log('error: ', ledgerListAPIResponse?.error);
      if (ledgerListAPIResponse?.error) {
        setIsEmpty(false);
        setLedgerList([]);
        setError({
          show: true,
          code: (ledgerListAPIResponse?.error as any)?.status ?? 500,
          message:
            (ledgerListAPIResponse?.error as any)?.data?.message?.message ??
            'Something went wrong!',
        });
      }
    }
    setIsPageLoading(false);
  }, [ledgerListAPIResponse]);

  return {
    isPageLoading,
    setIsPageLoading,
    pageNo,
    setPageNo,
    isEmpty,
    setIsEmpty,
    error,
    setError,
    showToastError,
    setShowToastError,
    isLedgerLoading,
    ledgerList,
    onScroll,
    lastItemRef,
    ledgerListAPIResponse,
  };
};
