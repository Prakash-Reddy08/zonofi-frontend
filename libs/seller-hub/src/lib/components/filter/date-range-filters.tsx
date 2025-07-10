import {
  DateRangeItem,
  DateRangeKeys,
  FilterRoute,
} from '@zonofi/zono-money-store';

const formatDate = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const getDate = (diff: number = 0) => {
  const date = new Date();
  const diffDays = date.getDate() - diff;
  return new Date(date.setDate(diffDays));
};

export const DATE_RANGE_FILTERS: Record<DateRangeKeys, DateRangeItem> = {
  [DateRangeKeys.Today]: {
    startDate: formatDate(getDate()),
    endDate: formatDate(getDate(-1)),
  },
  [DateRangeKeys.Yesterday]: {
    startDate: formatDate(getDate(1)),
    endDate: formatDate(getDate()),
  },
  [DateRangeKeys.ThisWeek]: {
    startDate: formatDate(getDate(new Date().getDay())),
    endDate: formatDate(getDate(-1)),
  },
  [DateRangeKeys.LastWeek]: {
    startDate: formatDate(getDate(new Date().getDay() + 8)),
    endDate: formatDate(formatDate(getDate(new Date().getDay() + 1))),
  },
  [DateRangeKeys.ThisMonth]: {
    startDate: formatDate(
      new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    ),
    endDate: formatDate(getDate(-1)),
  },
  [DateRangeKeys.Last3Months]: {
    startDate: formatDate(
      new Date(new Date().getFullYear(), new Date().getMonth() - 3, 1)
    ),
    endDate: formatDate(getDate(-1)),
  },
};

export const DEFAULT_DATE_RANGE: Partial<Record<FilterRoute, DateRangeItem>> = {
  [FilterRoute.Order]: DATE_RANGE_FILTERS[DateRangeKeys.ThisWeek],
};
