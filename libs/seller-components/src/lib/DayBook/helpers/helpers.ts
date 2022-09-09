//Todo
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
