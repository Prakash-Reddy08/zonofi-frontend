import { useState, useCallback } from 'react';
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
import { defaultDateRangeValue } from '../../helper';

export const useActiveCustomersList = () => {
  const [showCalender, setShowCalender] = useState(false);
  const [pendingDateRangeSelection, setPendingDateRangeSelection] = useState(
    defaultDateRangeValue
  );

  const appliedDateRange = useAppSelector(getAppliedDateRange);
  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';
  // useAppSelector(getSellerWorkspaceId);

  console.log('appliedDateRange=-=-=-=-=<>>>', appliedDateRange);
  const [getActiveCustomersApi, activeCustomersApiResponse] =
    useLazyGetActiveCustomersQuery();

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
    setPendingDateRangeSelection({
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    });
  };

  const applyNewDateRange = () => {
    dispatch(
      updateAppliedDateRange(pendingDateRangeSelection as DateRangeState)
    );
    resetAll();
    setShowCalender(false);
  };

  return {
    showCalender,
    setShowCalender,
    pendingDateRangeSelection,
    handleSelect,
    applyNewDateRange,
    activeCustomer,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    fetchActiveCustomers,
    setPendingDateRangeSelection,
    appliedDateRange,
  };
};
