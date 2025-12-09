import {
  AppliedDateRangeItem,
  MobileSiftScreen,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  DATE_RANGE_FILTER_STATES,
  DateRangeKeys,
  DEFAULT_DATE_RANGE_MAP,
} from '../constants';

export const getCustomDateRange = (range: AppliedDateRangeItem): string => {
  const startDate = range?.startDate
    ? moment(range?.startDate).startOf('day')
    : moment(DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.CONVERSATIONS]?.startDate);
  const endDate = range?.endDate
    ? moment(range?.endDate).endOf('day')
    : moment(DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.CONVERSATIONS]?.endDate);

  for (const key in DATE_RANGE_FILTER_STATES) {
    const predefined = DATE_RANGE_FILTER_STATES[key as DateRangeKeys];

    const predefinedStart = moment(predefined.startDate).startOf('day');
    const predefinedEnd = moment(predefined.endDate).endOf('day');

    if (predefinedStart.isSame(startDate) && predefinedEnd.isSame(endDate)) {
      return key;
    }
  }

  return `${startDate.format('DD MMM')} - ${endDate.format('DD MMM')}`;
};
