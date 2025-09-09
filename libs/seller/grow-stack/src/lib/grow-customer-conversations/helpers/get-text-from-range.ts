import moment from 'moment';
import { DATE_RANGE_FILTERS } from '../../components/filters/date-range-filters';
import { DateRangeKeys } from '../types';
import { DateRangeState } from '@zonofi/seller-rtk-store';

export const defaultDateRangeValue = {
  key: 'selection',
  startDate: moment().subtract(7, 'days').toDate(),
  endDate: moment().toDate(),
};

export const getTextFromRange = (range: DateRangeState): string => {
  const startDate = range?.startDate
    ? moment(range?.startDate).startOf('day')
    : moment(defaultDateRangeValue.startDate);
  const endDate = range?.endDate
    ? moment(range?.endDate).endOf('day')
    : moment(defaultDateRangeValue.endDate);

  for (const key in DATE_RANGE_FILTERS) {
    const predefined = DATE_RANGE_FILTERS[key as DateRangeKeys];

    const predefinedStart = moment(predefined.startDate).startOf('day');
    const predefinedEnd = moment(predefined.endDate).endOf('day');

    if (predefinedStart.isSame(startDate) && predefinedEnd.isSame(endDate)) {
      return key;
    }
  }

  return `${startDate.format('DD MMM, YY')} ${
    startDate.format('DD MMM, YY') === endDate.format('DD MMM, YY')
      ? ''
      : `- ${endDate.format('DD MMM, YY')}`
  }`;
};
