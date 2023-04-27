import { dispatch, updateDateFilter } from '@zonofi/seller-rtk-store';
import moment from 'moment-timezone';
import { DayFilterOption } from '../types/enum';

export const DateRangeSelectionOptionsArray = [
  {
    label: DayFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  {
    label: DayFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DayFilterOption.Date_Range,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

export const DateSelctionOptionArray = [
  {
    label: DayFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  {
    label: DayFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DayFilterOption.Select_Date,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

export const getFiscalDates = (date = moment()) => {
  let thisFiscalStart = '';
  let thisFiscalEnd = '';
  if (date.quarter() >= 2) {
    thisFiscalStart = date.month('April').startOf('month').format('YYYY-MM-DD');
    thisFiscalEnd = date
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format('YYYY-MM-DD');
  } else {
    thisFiscalStart = date
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = date.month('March').endOf('month').format('YYYY-MM-DD');
  }
  return { thisFiscalStart, thisFiscalEnd };
};

export const updateDateFilters = (segment, startDate, endDate, selectedId) => {
  dispatch(
    updateDateFilter({
      segment: segment,
      startDate: startDate,
      endDate: endDate,
      type: selectedId,
    })
  );
};
