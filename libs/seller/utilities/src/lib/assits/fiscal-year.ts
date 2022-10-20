import moment from 'moment';

export const getCurrentFinancialYearDates = () => {
  let thisFiscalStart: string, thisFiscalEnd: string;
  if (moment().quarter() >= 2) {
    thisFiscalStart = moment()
      .month('April')
      .startOf('month')
      .format('DD/MM/YYYY');
    thisFiscalEnd = moment()
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format('DD/MM/YYYY');
  } else {
    thisFiscalStart = moment()
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format('DD/MM/YYYY');
    thisFiscalEnd = moment().month('March').endOf('month').format('DD/MM/YYYY');
  }
  return {
    thisFiscalStart,
    thisFiscalEnd,
  };
};
