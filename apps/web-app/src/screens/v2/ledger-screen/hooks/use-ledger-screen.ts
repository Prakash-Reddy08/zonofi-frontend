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
