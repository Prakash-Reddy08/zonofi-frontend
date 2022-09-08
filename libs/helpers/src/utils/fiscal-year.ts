import moment from 'moment';

export const getCurrentFinancialYearDates = () => {
  let thisFiscalStart: string, thisFiscalEnd: string;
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
  return {
    thisFiscalStart,
    thisFiscalEnd,
  };
};
