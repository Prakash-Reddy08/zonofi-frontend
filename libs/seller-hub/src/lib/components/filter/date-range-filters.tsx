import { DateRangeItem, DateRangeKeys } from '@zonofi/zono-money-store';
import moment from 'moment';

export const DATE_RANGE_FILTERS: Record<DateRangeKeys, DateRangeItem> = {
  [DateRangeKeys.Today]: {
    startDate: moment().startOf('day').toDate(),
    endDate: moment().endOf('day').toDate(),
  },
  [DateRangeKeys.Yesterday]: {
    startDate: moment().subtract(1, 'day').startOf('day').toDate(),
    endDate: moment().subtract(1, 'day').endOf('day').toDate(),
  },
  [DateRangeKeys.ThisWeek]: {
    startDate: moment().startOf('week').toDate(),
    endDate: moment().endOf('day').toDate(),
  },
  [DateRangeKeys.LastWeek]: {
    startDate: moment().subtract(1, 'week').startOf('week').toDate(),
    endDate: moment().subtract(1, 'week').endOf('week').toDate(),
  },
  [DateRangeKeys.ThisMonth]: {
    startDate: moment().startOf('month').toDate(),
    endDate: moment().endOf('day').toDate(),
  },
  [DateRangeKeys.Last3Months]: {
    startDate: moment().subtract(3, 'months').startOf('month').toDate(),
    endDate: moment().endOf('day').toDate(),
  },
};
