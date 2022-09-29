import { dispatch, updateFilterInfo } from '@zonofi/seller-store';
import moment from 'moment-timezone';
import { DayFilterOption } from '../types/enum';

export const DaySelectionOptionsArray = [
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
export const updateDateFilters = (segment, startDate, endDate, selectedId) => {
  dispatch(
    updateFilterInfo({
      segment: segment,
      startDate: startDate,
      endDate: endDate,
      type: selectedId,
    })
  );
};

export const getFiscalDates = () => {
  let thisFiscalStart = '';
  let thisFiscalEnd = '';
  if (moment().quarter() >= 2) {
    thisFiscalStart = moment()
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = moment()
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format('YYYY-MM-DD');
  } else {
    thisFiscalStart = moment()
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = moment().month('March').endOf('month').format('YYYY-MM-DD');
  }
  return { thisFiscalStart, thisFiscalEnd };
};

export const updateDateFilters = (segment, startDate, endDate, selectedId) => {
  dispatch(
    updateFilterInfo({
      segment: segment,
      startDate: startDate,
      endDate: endDate,
      type: selectedId,
    })
  );
};
