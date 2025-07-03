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
    (params: { pageNo: number; pageSize: number }) => {
      getActiveCustomersApi({
        sellerWorkspaceId,
        startDate: moment(appliedDateRange.startDate)
          .startOf('day')
          .format('YYYY-MM-DD'),
        endDate: moment(appliedDateRange.endDate)
          .add(1, 'day')
          .startOf('day')
          .format('YYYY-MM-DD'),
        ...params,
      });
    },
    [appliedDateRange]
  );

  const memoizedActiveCustomers = useMemo(() => {
    return activeCustomersApiResponse?.data?.activeUsers ?? [];
  }, [activeCustomersApiResponse?.data?.activeUsers]);

  const {
    data: activeCustomer,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
  } = usePaginatedList<ActiveCustomer>({
    fetchDataApiCall: fetchActiveCustomers,
    apiResponseData: memoizedActiveCustomers,
    isLoading: activeCustomersApiResponse.isLoading,
    uniqueKey: 'inviteId',
    dependencies: [
      appliedDateRange.startDate.toString(),
      appliedDateRange.endDate.toString(),
    ],
    isError: activeCustomersApiResponse.isError,
  });

  const handleSelect = (ranges: any) => {
    const newRange = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange);
  };

  const applyNewDateRange = () => {
    updateRange(dateRangeSelection as DateRangeState);
    setShowCalender(false);
    resetAll();
  };

  return {
    showCalender,
    setShowCalender,
    dateRangeSelection: dateRangeSelection ?? appliedDateRange,
    handleSelect,
    applyNewDateRange,
    activeCustomer,
    lastItemRef,
    onScroll,
    isPageLoading,
    fetchActiveCustomers,
    setDateRangeSelection,
    resetRange,
  };
};
