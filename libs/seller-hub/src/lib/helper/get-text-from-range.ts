import { DateRangeState } from '@zonofi/zono-money-store';
import moment from 'moment';
const today = moment().startOf('day');

export const defaultDateRangeValue = {
  key: 'selection',
  startDate: moment().subtract(7, 'days').toDate(),
  endDate: moment().toDate(),
};

export const getTextFromRange = (dateRange: DateRangeState): string => {
  const start = moment(dateRange.startDate).startOf('day');
  const end = moment(dateRange.endDate).startOf('day');

  const isDefaultRange = start.isSame(today, 'day') && end.isSame(today, 'day');

  if (isDefaultRange || start.isSame(end, 'day')) {
    return start.format('DD MMM YYYY');
  }

  return `${start.format('DD MMM YYYY')} - ${end.format('DD MMM YYYY')}`;
};
