import { useState, useCallback, useMemo } from 'react';
import moment from 'moment';
import {
  ActiveCustomer,
  DateRangeState,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetActiveCustomersQuery,
} from '@zonofi/zono-money-store';
import { usePaginatedList, useUrlDateRange } from '../../hooks';

export const useActiveCustomersList = () => {
  const [showCalender, setShowCalender] = useState(false);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const {
    dateRangeSelection: appliedDateRange,
    updateRange,
    resetRange,
  } = useUrlDateRange();

  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const [getActiveCustomersApi, activeCustomersApiResponse] =
    useLazyGetActiveCustomersQuery();

  const fetchActiveCustomers = useCallback(
    ({ pageNo, pageSize }: { pageNo: number; pageSize: number }) => {
      return getActiveCustomersApi({
        sellerWorkspaceId,
        startDate: moment(appliedDateRange.startDate)
          .startOf('day')
          .format('YYYY-MM-DD'),
        endDate: moment(appliedDateRange.endDate)
          .add(1, 'day')
          .startOf('day')
          .format('YYYY-MM-DD'),
        pageNo,
        pageSize,
      }).unwrap();
    },
    [appliedDateRange]
  );

  const memoizedActiveCustomers = useMemo(
    () => activeCustomersApiResponse?.data?.activeUsers ?? [],
    [activeCustomersApiResponse?.data?.activeUsers]
  );

  const {
    data: activeCustomer,
    lastItemRef,
    resetAll,
    pageNo,
    isPageLoading,
  } = usePaginatedList<ActiveCustomer>({
    fetchDataApiCall: fetchActiveCustomers,
    apiResponseData: memoizedActiveCustomers,
    isLoading: activeCustomersApiResponse.isLoading,
    isError: activeCustomersApiResponse.isError,
    uniqueKey: 'inviteId',
    dependencies: [
      appliedDateRange.startDate.toString(),
      appliedDateRange.endDate.toString(),
    ],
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
    activeCustomer,
    lastItemRef,
    isPageLoading,
    fetchActiveCustomers,
    setDateRangeSelection,
    resetRange,
    pageNo,
  };
};
