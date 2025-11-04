import { useState, useCallback, useMemo } from 'react';
import moment from 'moment';
import {
  FieldOpsCustomerListData,
  useLazyGetBeatPlanCustomerListQuery,
  DateRangeState,
  getWorkspaceId,
  useAppSelector,
  getUserData,
} from '@zonofi/zono-money-store';
import { usePaginatedList, useUrlDateRange } from '../../hooks';

export const useFieldOpsCustomers = () => {
  const [showCalender, setShowCalender] = useState(false);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;

  const [getFieldOpsCustomerListApi, getFieldOpsCustomerListResponse] =
    useLazyGetBeatPlanCustomerListQuery();

  const fetchFieldOpsCustomerList = useCallback(
    (params: { pageNo: number; pageSize: number; refresh?: boolean }) => {
      getFieldOpsCustomerListApi({
        sellerWorkspaceId: sellerWorkspaceId,
        teamMemberId: teamMemberId || '',
        pageNo: params.refresh ? 1 : params.pageNo,
        pageSize: params.pageSize,
      });
    },
    [appliedDateRange]
  );

  const memoizedCustomersList = useMemo(
    () => getFieldOpsCustomerListResponse?.data?.data ?? [],
    [getFieldOpsCustomerListResponse?.data?.data]
  );

  const {
    data: fieldOpsCustomer,
    lastItemRef,
    resetAll,
    pageNo,
    onScroll,
    isPageLoading,
    isEndOfList,
  } = usePaginatedList<FieldOpsCustomerListData>({
    fetchDataApiCall: fetchFieldOpsCustomerList,
    apiResponseData: memoizedCustomersList,
    isLoading: getFieldOpsCustomerListResponse.isLoading,
    isError: getFieldOpsCustomerListResponse.isError,
    uniqueKey: 'id',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
    ],
    paginationMeta: {
      startRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.startRecord || 0,
      endRecord:
        getFieldOpsCustomerListResponse?.data?.pagination?.endRecord || 0,
      totalCount:
        getFieldOpsCustomerListResponse?.data?.pagination?.totalItems || 0,
    },
  });

  const handleSelect = (ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange);
  };

  const applyNewDateRange = () => {
    if (dateRangeSelection) {
      updateRange(dateRangeSelection);
      setShowCalender(false);
      resetAll();
    }
  };

  return {
    showCalender,
    setShowCalender,
    dateRangeSelection: dateRangeSelection ?? appliedDateRange,
    handleSelect,
    applyNewDateRange,
    fieldOpsCustomer,
    lastItemRef,
    isPageLoading,
    fetchFieldOpsCustomerList,
    setDateRangeSelection,
    pageNo,
    onScroll,
    isLoading:
      pageNo === 1 &&
      (getFieldOpsCustomerListResponse.isUninitialized ||
        getFieldOpsCustomerListResponse.isLoading),
    isEndOfList,
  };
};
