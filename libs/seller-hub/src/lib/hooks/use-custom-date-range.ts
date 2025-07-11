import { useState, useCallback } from 'react';
import moment from 'moment';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';
import { useUrlDateRange } from './use-url-date-range';

export const useCustomDateRange = (
  dateRangeSelection?: DateRangeState,
  setDateRangeSelection?: (val: DateRangeState | null) => void,
  route?: FilterRoute
) => {
  const { dateRangeFromUrl, updateRange } = useUrlDateRange();

  const [showCalender, setShowCalender] = useState(false);

  const handleSelect = useCallback((ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection?.(newRange as DateRangeState);
  }, []);

  const applyNewDateRange = (dateRange?: DateRangeState) => {
    updateRange(dateRange ?? (dateRangeSelection as DateRangeState));
    setShowCalender(false);
  };

  return {
    showCalender,
    setShowCalender,
    dateRangeFromUrl,
    handleSelect,
    applyNewDateRange,
  };
};
