import { FilterType } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import { getCurrentFinancialYearDates } from './fiscal-year';
import { getFormattedDate } from './formatted-strings';

export const getSelectedDates = (
  type: string,
  startDate?: Date,
  endDate?: Date
): { startDate: string; endDate: string } => {
  if (
    type === FilterType.SELECT_DATE_RANGE &&
    !_.isUndefined(startDate) &&
    !_.isUndefined(endDate)
  ) {
    return {
      startDate: getFormattedDate(startDate, 'date-time-start'),
      endDate: getFormattedDate(endDate, 'date-time-end'),
    };
  }

  switch (type) {
    case FilterType.TODAY:
      return {
        startDate: getFormattedDate(moment().toString(), 'date-time-start'),
        endDate: getFormattedDate(moment().toString(), 'date-time-end'),
      };
    case FilterType.YESTERDAY:
      return {
        startDate: getFormattedDate(
          moment().subtract(1, 'day').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().subtract(1, 'day').toString(),
          'date-time-end'
        ),
      };
    case FilterType.THIS_WEEK:
      return {
        startDate: getFormattedDate(
          moment().startOf('week').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().endOf('week').toString(),
          'date-time-end'
        ),
      };
    case FilterType.THIS_MONTH:
      return {
        startDate: getFormattedDate(
          moment().startOf('month').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().endOf('month').toString(),
          'date-time-end'
        ),
      };
    case FilterType.THIS_QUARTER:
      return {
        startDate: getFormattedDate(
          moment().startOf('quarter').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().endOf('quarter').toString(),
          'date-time-start'
        ),
      };
    case FilterType.THIS_FINANCIAL_YEAR:
      return {
        startDate: `${
          getCurrentFinancialYearDates('YYYY-MM-DD').fiscalStart
        } 00:00:00`,
        endDate: `${
          getCurrentFinancialYearDates('YYYY-MM-DD').fiscalEnd
        } 23:59:59`,
      };
    default:
      return {
        startDate: getFormattedDate(moment().toString(), 'date-time-start'),
        endDate: getFormattedDate(moment().toString(), 'date-time-end'),
      };
  }
};
