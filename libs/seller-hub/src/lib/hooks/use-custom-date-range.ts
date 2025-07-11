import { useState, useCallback } from 'react';
import moment from 'moment';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';
import { useUrlDateRange } from './use-url-date-range';

export const useCustomDateRange = (route?: FilterRoute) => {
  const { dateRangeFromUrl, updateRange, resetRange } = useUrlDateRange();

  const [showCalender, setShowCalender] = useState(false);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const handleSelect = useCallback((ranges: any) => {
    const newRange: DateRangeState = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange);
  }, []);

  const applyNewDateRange = (dateRange?: DateRangeState) => {
    updateRange(dateRange ?? (dateRangeSelection as DateRangeState));
    setShowCalender(false);
  };

  const resetAndClose = () => {
    resetRange();
    setDateRangeSelection(null);
    setShowCalender(false);
  };

  return {
    showCalender,
    setShowCalender,
    dateRangeSelection: dateRangeSelection ?? dateRangeFromUrl,
    handleSelect,
    applyNewDateRange,
    resetAndClose,
  };
};
