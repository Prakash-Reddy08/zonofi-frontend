import { useState, useCallback } from 'react';
import moment from 'moment';
import {
  ActiveCustomer,
  useLazyGetActiveCustomersQuery,
} from '@zonofi/zono-money-store';
import { usePaginatedList } from '../../hooks';
import { defaultDateRangeValue } from '../../helper';

const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

export const useActiveCustomersList = () => {
  const [showCalender, setShowCalender] = useState(false);
  const [appliedDateRange, setAppliedDateRange] = useState([
    defaultDateRangeValue,
  ]);
  const [pendingDateRangeSelection, setPendingDateRangeSelection] = useState([
    defaultDateRangeValue,
  ]);

  const [getActiveCustomersApi, activeCustomersApiResponse] =
    useLazyGetActiveCustomersQuery();

  const fetchActiveCustomers = useCallback(
    (params: { pageNo: number; pageSize: number }) => {
      getActiveCustomersApi({
        sellerWorkspaceId,
        startDate: moment(appliedDateRange[0].startDate)
          .startOf('day')
          .format('YYYY-MM-DD'),
        endDate: moment(appliedDateRange[0].endDate)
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
      appliedDateRange[0].startDate.toString(),
      appliedDateRange[0].endDate.toString(),
    ],
  });

  const handleSelect = (ranges: any) => {
    setPendingDateRangeSelection([
      {
        startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
        endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
        key: 'selection',
      },
    ]);
  };

  const applyNewDateRange = () => {
    setAppliedDateRange(pendingDateRangeSelection);
    resetAll();
    setShowCalender(false);
  };

  return {
    showCalender,
    setShowCalender,
    appliedDateRange,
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
  };
};
