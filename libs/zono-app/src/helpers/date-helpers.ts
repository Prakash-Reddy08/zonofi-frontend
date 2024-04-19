import moment from 'moment';

export const isDateWithinThisWeek = (date: string) => {
  const startOfThisWeek = moment().startOf('week');
  const todayDate = moment();
  return moment(date, 'DD/MM/YY').isBetween(
    startOfThisWeek,
    todayDate,
    'date',
    '[]'
  );
};

export const formatDateWithYearCheck = (date: string) => {
  if (!date) return '';
  
  const currentYear = new Date().getFullYear();

  if (new Date(date).getFullYear() === currentYear) {
    return moment(date).format('MMM D, hh:mm a');
  }

  return moment(date).format('D MMM YY, hh:mm a');
};
