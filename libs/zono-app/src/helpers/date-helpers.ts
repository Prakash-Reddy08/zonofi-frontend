import moment from 'moment';

export const isDateWithinThisWeek = (date: string) => {
  const startOfThisWeek = moment().startOf('week');
  const todayDate = moment();
  return moment(date, 'DD/MM/YY').isBetween(startOfThisWeek, todayDate, 'date', '[]');
};
