import moment from 'moment';
const today = moment().startOf('day');

interface DateRange {
  key?: string;
  startDate: string | Date;
  endDate: string | Date;
}

export const defaultDateRangeValue = {
  startDate: today.toDate(),
  endDate: today.toDate(),
  key: 'selection',
};

export const getTextFromRange = (dateRange: DateRange): string => {
  const start = moment(dateRange.startDate).startOf('day');
  const end = moment(dateRange.endDate).startOf('day');

  const isDefaultRange = start.isSame(today, 'day') && end.isSame(today, 'day');

  if (isDefaultRange || start.isSame(end, 'day')) {
    return start.format('DD MMM YYYY');
  }

  return `${start.format('DD MMM YYYY')} - ${end.format('DD MMM YYYY')}`;
};
