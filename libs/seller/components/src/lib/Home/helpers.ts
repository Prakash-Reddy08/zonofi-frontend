import moment from 'moment-timezone';
import { HomeDateFilterOption } from './types/enum';

export const DateSelectionOptionsArray = [
  {
    label: HomeDateFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  {
    label: HomeDateFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Week,
    dateTime: {
      startDate: moment().startOf('week').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('week').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Month,
    dateTime: {
      startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Quarter,
    dateTime: {
      startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Year,
    dateTime: {
      startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.Date_Range,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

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
  return {thisFiscalStart, thisFiscalEnd};
};
