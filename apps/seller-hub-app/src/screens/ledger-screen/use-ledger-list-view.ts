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
  DateRangeState,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export const useLedgerList = () => {
  const { customerId } = useParams();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getLedgerListApi, getLedgerListResponse] =
    useLazyGetCustomerLedgerQuery();

  const [getTrialBalanceApi, getTrialBalanceRes] =
    useLazyGetLedgerTrailBalanceSummaryQuery();

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDateRange, setSelectedDateRange] =
    useState<DateRangeState | null>(null);

  const handleSelect = (ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setSelectedDateRange(newRange);
  };

  const fetchCustomerLedgerList = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      if (
        appliedDateRange?.startDate &&
        appliedDateRange?.endDate &&
        customerId
      )
        getLedgerListApi({
          sellerWorkspaceId: workspaceId,
          inviteId: customerId!,
          pageNo,
          pageSize,
          startDate: `${moment(
            appliedDateRange?.startDate,
            'DD/MM/YYYY'
          ).format('YYYY-MM-DD')}`,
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
    resetAll,
  } = usePaginatedList<PartyAccountBook>({
    fetchDataApiCall: fetchCustomerLedgerList,
    apiResponseData:
      getLedgerListResponse?.data?.partyAccountBook ??
      ([] as PartyAccountBook[]),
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

  const applyNewDateRange = () => {
    if (selectedDateRange) {
      updateRange(selectedDateRange);
      setShowCalendar(false);
      resetAll();
    }
  };

  useEffect(() => {
    if (
      appliedDateRange?.startDate &&
      appliedDateRange?.endDate &&
      customerId
    ) {
      getTrialBalanceApi({
        sellerWorkspaceId: workspaceId,
        inviteId: customerId,
        startDate: `${moment(appliedDateRange?.startDate, 'YYYY/MM/DD').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(appliedDateRange?.endDate, 'YYYY/MM/DD').format(
          'YYYY-MM-DD'
        )}`,
      });
    }
  }, [
    customerId,
    workspaceId,
    appliedDateRange?.startDate.toString(),
    appliedDateRange?.endDate.toString(),
  ]);

  console.log('appliedDateRange', appliedDateRange);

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
    dateRangeSelection: selectedDateRange ?? appliedDateRange,
    showCalendar,
    setShowCalendar,
    setSelectedDateRange,
    handleSelect,
    applyNewDateRange,
  };
};
