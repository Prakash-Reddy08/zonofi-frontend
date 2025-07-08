import { DateRangeState } from '@zonofi/zono-money-store';
import moment from 'moment';
import { isToday, isYesterday } from './valid-date-range-object';

export const defaultDateRangeValue = {
  key: 'selection',
  startDate: moment().subtract(7, 'days').toDate(),
  endDate: moment().toDate(),
};

export const getTextFromRange = (dateRange: DateRangeState): string => {
  const start = moment(dateRange.startDate).startOf('day');
  const end = moment(dateRange.endDate).startOf('day');

  if (isToday(start.toLocaleString(), end.toLocaleString())) return 'Today';

  if (isYesterday(start.toString(), end.toLocaleString())) return 'Yesterday';

  if (start.isSame(end, 'day')) {
    return start.format('DD MMM YYYY');
  }

  return `${start.format('DD MMM YYYY')} - ${end.format('DD MMM YYYY')}`;
};
