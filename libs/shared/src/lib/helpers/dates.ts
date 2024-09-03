import moment from 'moment';

export enum DateFilter {
  This_Week = 'This Week',
  Last_Week = 'Last Week',
  This_Month = 'This Month',
  Last_Month = 'Last Month',
  Last_Three_Months = 'Last 3 Months',
  Last_SIX_Months = 'Last 6 Months',
  This_Year = 'This Year',
  Last_Year = 'Last Year',
  TODAY = 'Today',
  CUSTOM_DATE = 'Custom Date',
}

export const CFAReportsDateSelectionOptionsArray = [
  {
    label: DateFilter.TODAY,
    dateTime: {
      startDate: new Date(moment().format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.This_Week,
    dateTime: {
      startDate: new Date(moment().startOf('week').toDate()),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Week,
    dateTime: {
      startDate: new Date(
        moment().subtract(1, 'weeks').startOf('week').add(1, 'days').toDate()
      ),
      endDate: new Date(
        moment().subtract(1, 'weeks').endOf('week').add(1, 'days').toDate()
      ),
    },
  },
  {
    label: DateFilter.This_Month,
    dateTime: {
      startDate: new Date(moment().startOf('month').toDate()),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Month,
    dateTime: {
      startDate: new Date(
        moment().clone().subtract(1, 'month').startOf('month').toDate()
      ),
      endDate: new Date(
        moment().clone().subtract(1, 'month').endOf('month').toDate()
      ),
    },
  },
  {
    label: DateFilter.CUSTOM_DATE,
    dateTime: {
      startDate: new Date(moment().format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
];
