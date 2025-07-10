import { DateRangeKeys, DateRangeState } from '@zonofi/zono-money-store';
import moment from 'moment';
import { DATE_RANGE_FILTERS } from '../components';
import { formatToDDMMYYYY } from './valid-date-range-object';

export const defaultDateRangeValue = {
  key: 'selection',
  startDate: moment().subtract(7, 'days').toDate(),
  endDate: moment().toDate(),
};

export const getTextFromRange = (range: DateRangeState): string => {
  const startDate =
    typeof range.startDate === 'string'
      ? range.startDate
      : formatToDDMMYYYY(range.startDate as Date);

  const endDate =
    typeof range.endDate === 'string'
      ? range.endDate
      : formatToDDMMYYYY(range.endDate as Date);

  for (const key in DATE_RANGE_FILTERS) {
    const predefined = DATE_RANGE_FILTERS[key as DateRangeKeys];

    if (predefined.startDate === startDate && predefined.endDate === endDate) {
      return key;
    }
  }

  return 'Custom';
};
