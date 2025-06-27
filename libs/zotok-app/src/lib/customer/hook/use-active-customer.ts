import { useState, useCallback, useEffect } from 'react';
import moment from 'moment';
import {
  ActiveCustomer,
  DateRangeState,
  dispatch,
  getAppliedDateRange,
  getSellerWorkspaceId,
  updateAppliedDateRange,
  useAppSelector,
  useLazyGetActiveCustomersQuery,
} from '@zonofi/zono-money-store';
import { usePaginatedList } from '../../hooks';
import { defaultDateRangeValue, isValidDateRangeObject } from '../../helper';

export const useActiveCustomersList = () => {
  const [showCalender, setShowCalender] = useState(false);
  const [dateRangeSelection, setDateRangeSelection] = useState(
    defaultDateRangeValue
  );

  const appliedDateRange = useAppSelector(getAppliedDateRange);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const [getActiveCustomersApi, activeCustomersApiResponse] =
    useLazyGetActiveCustomersQuery();

  useEffect(() => {
    if (isValidDateRangeObject(appliedDateRange)) {
      setDateRangeSelection(appliedDateRange);
    }
  }, [appliedDateRange]);

  const fetchActiveCustomers = useCallback(
    (params: { pageNo: number; pageSize: number }) => {
      getActiveCustomersApi({
        sellerWorkspaceId,
        startDate: moment(appliedDateRange?.startDate)
          .startOf('day')
          .format('YYYY-MM-DD'),
        endDate: moment(appliedDateRange?.endDate)
          .add(1, 'day')
          .startOf('day')
          .format('YYYY-MM-DD'),
        ...params,
      });
    },
    [appliedDateRange]
  );

  const {
    data: activeCustomer,
    pageNo,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
  } = usePaginatedList<ActiveCustomer>({
    fetchDataApiCall: fetchActiveCustomers,
    apiResponseData: activeCustomersApiResponse?.data?.activeUsers ?? [],
    isLoading: activeCustomersApiResponse.isLoading,
    uniqueKey: 'inviteId',
    dependencies: [
      appliedDateRange?.startDate.toString(),
      appliedDateRange?.endDate.toString(),
    ],
    isError: activeCustomersApiResponse.isLoading,
  });

  const handleSelect = (ranges: any) => {
    setDateRangeSelection({
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    });
  };

  const applyNewDateRange = () => {
    dispatch(updateAppliedDateRange(dateRangeSelection as DateRangeState));
    setShowCalender(false);
    resetAll();
  };

  return {
    showCalender,
    setShowCalender,
    dateRangeSelection,
    handleSelect,
    applyNewDateRange,
    activeCustomer,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    fetchActiveCustomers,
    setDateRangeSelection,
    appliedDateRange,
  };
};
