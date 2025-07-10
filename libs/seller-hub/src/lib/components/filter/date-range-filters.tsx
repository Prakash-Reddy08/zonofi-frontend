import { DateRangeKeys } from '@zonofi/zono-money-store';
import { formatDate, formatToDDMMYYYY, getDate } from '../../helper';

export const DATE_RANGE_FILTERS: Record<
  DateRangeKeys,
  { startDate: string; endDate: string }
> = {
  [DateRangeKeys.Today]: {
    startDate: formatToDDMMYYYY(formatDate(getDate())),
    endDate: formatToDDMMYYYY(formatDate(getDate())),
  },
  [DateRangeKeys.Yesterday]: {
    startDate: formatToDDMMYYYY(formatDate(getDate(1))),
    endDate: formatToDDMMYYYY(formatDate(getDate(1))),
  },
  [DateRangeKeys.ThisWeek]: {
    startDate: formatToDDMMYYYY(formatDate(getDate(new Date().getDay()))),
    endDate: formatToDDMMYYYY(formatDate(getDate(-1))),
  },
  [DateRangeKeys.LastWeek]: {
    startDate: formatToDDMMYYYY(formatDate(getDate(new Date().getDay() + 7))),
    endDate: formatToDDMMYYYY(formatDate(getDate(new Date().getDay() + 1))),
  },
  [DateRangeKeys.ThisMonth]: {
    startDate: formatToDDMMYYYY(
      formatDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
    ),
    endDate: formatToDDMMYYYY(formatDate(getDate())),
  },
  [DateRangeKeys.Last3Months]: {
    startDate: formatToDDMMYYYY(
      formatDate(
        new Date(new Date().getFullYear(), new Date().getMonth() - 3, 1)
      )
    ),
    endDate: formatToDDMMYYYY(formatDate(getDate())),
  },
};
