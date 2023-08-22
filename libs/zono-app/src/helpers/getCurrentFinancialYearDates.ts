import moment from 'moment';

export const getCurrentFinancialYearDates = (format: string) => {
  let thisFiscalStart: string, thisFiscalEnd: string;
  if (moment().quarter() >= 2) {
    thisFiscalStart = moment().month('April').startOf('month').format(format);
    thisFiscalEnd = moment()
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format(format);
  } else {
    thisFiscalStart = moment()
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format(format);
    thisFiscalEnd = moment().month('March').endOf('month').format(format);
  }
  return {
    thisFiscalStart,
    thisFiscalEnd,
  };
};
