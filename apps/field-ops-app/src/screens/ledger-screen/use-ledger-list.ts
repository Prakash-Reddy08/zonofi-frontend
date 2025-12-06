import {
  SortDirection,
  usePaginatedList,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  useLazyGetCustomerLedgerQuery,
  useLazyGetLedgerTrailBalanceSummaryQuery,
  getWorkspaceId,
  PartyAccountBook,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export const useLedgerList = () => {
  const { customerId } = useParams();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getLedgerListApi, getLedgerListResponse] =
    useLazyGetCustomerLedgerQuery();

  const [getTrialBalanceApi, getTrialBalanceRes] =
    useLazyGetLedgerTrailBalanceSummaryQuery();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

  const fetchCustomerLedgerList = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      getLedgerListApi({
        sellerWorkspaceId: workspaceId,
        inviteId: customerId!,
        pageNo,
        pageSize,
        startDate: `${moment(appliedDateRange?.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(appliedDateRange?.endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )}`,
        sortBy: 'createdDate',
        sortDirection: SortDirection.DESCENDING,
      });
    },
    [appliedDateRange, customerId, workspaceId]
  );

  const {
    data: ledgerListData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    isEndOfList,
  } = usePaginatedList<PartyAccountBook>({
    fetchDataApiCall: fetchCustomerLedgerList,
    apiResponseData: getLedgerListResponse?.data?.partyAccountBook,
    isLoading: getLedgerListResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
    ],
    isError: getLedgerListResponse.isError,
    paginationMeta: {
      startRecord: getLedgerListResponse?.data?.startRecord || 0,
      endRecord: getLedgerListResponse?.data?.endRecord || 0,
      totalCount: getLedgerListResponse?.data?.totalPartyAccountBook || 0,
    },
  });

  useEffect(() => {
    getTrialBalanceApi({
      sellerWorkspaceId: workspaceId,
      inviteId: customerId!,
      startDate: `${moment(appliedDateRange?.startDate, 'YYYY/MM/DD').format(
        'YYYY-MM-DD'
      )}`,
      endDate: `${moment(appliedDateRange?.endDate, 'YYYY/MM/DD').format(
        'YYYY-MM-DD'
      )}`,
    });
  }, [appliedDateRange]);

  return {
    trialBalanceSummary: getTrialBalanceRes.data,
    isTrialBalanceSummaryLoading: getTrialBalanceRes.isLoading,
    ledgerListData,
    onScroll,
    lastItemRef,
    isEndOfList,
    isLedgerListLoading: isPageLoading,
    pageNo,
    creditLimit: getLedgerListResponse?.data?.creditLimit || 0,
  };
};
