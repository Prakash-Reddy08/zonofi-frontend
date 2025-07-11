import { useState, useCallback } from 'react';
import moment from 'moment';
import { DateRangeItem, FilterRoute } from '@zonofi/zono-money-store';
import { useUrlDateRange } from './use-url-date-range';

export const useCustomDateRange = (
  dateRangeSelection: DateRangeItem,
  setDateRangeSelection: (val: DateRangeItem | null) => void,
  route?: FilterRoute
) => {
  const { dateRangeFromUrl, updateRange } = useUrlDateRange();

  const [showCalender, setShowCalender] = useState(false);

  const handleSelect = useCallback((ranges: any) => {
    const newRange: DateRangeItem = {
      key: 'selection',
      startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
      endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
    };
    setDateRangeSelection(newRange as DateRangeItem);
  }, []);

  const applyNewDateRange = (dateRange?: DateRangeItem) => {
    updateRange(dateRange ?? (dateRangeSelection as DateRangeItem));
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
