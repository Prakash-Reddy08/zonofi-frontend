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

export const formatDateTimeWithYearCheck = (date: string) => {
  if (!date) return '';

  const currentYear = new Date().getFullYear();

  if (new Date(date).getFullYear() === currentYear) {
    return moment(date).format('MMM D, hh:mm a');
  }

  return moment(date).format('D MMM YY, hh:mm a');
};

export const formatDateWithYearCheck = (
  date: string,
  isIncludeYear: boolean = true
) => {
  if (!date) return '';

  const currentYear = new Date().getFullYear();

  if (isIncludeYear && new Date(date).getFullYear() === currentYear) {
    return moment(date).format('D-MM');
  }

  return moment(date).format('D-MM-YY');
};

export const getChartDateLabel = (
  startDate: string,
  endDate: string,
  format: string,
  isIncludeCurrentYear: boolean = true
) => {
  const currentYear = moment().year();
  const tempStartDate = moment(startDate, format);
  const tempEndDate = moment(endDate, format);
  const startDatee = tempStartDate.date();
  const startMonth = tempStartDate.month();
  const startYear = tempStartDate.year();

  const endDatee = tempEndDate.date();
  const endMonth = tempEndDate.month();
  const endYear = tempEndDate.year();

  if (
    startDatee === endDatee &&
    startMonth === endMonth &&
    startYear === endYear
  ) {
    return formatDateWithYearCheck(tempStartDate.format());
  }

  if (startYear === endYear) {
    return `${formatDateWithYearCheck(
      tempStartDate.format(),
      startYear === currentYear && isIncludeCurrentYear
    )}\n${formatDateWithYearCheck(
      tempEndDate.format(),
      startYear === currentYear && isIncludeCurrentYear
    )}`;
  }

  return `${formatDateWithYearCheck(
    tempStartDate.format(),
    false
  )}\n${formatDateWithYearCheck(tempEndDate.format(), false)}`;
};

//to use this helper date must be a string of format 'DD-MM-YYYY'
export const checkIfDateIsOfCurrentYear = (date: string) => {
  return moment().year() === moment(date, 'DD-MM-YYYY').year();
};

const dateFormats = [
  'DD/MM/YYYY',
  'D/MM/YYYY',
  'MM/DD/YY',
  'DD/MMM/YY',
  'D/MMM/YY',
  'DD/MMM/YYYY',
  'D/MMM/YYYY',
  'DD MMM, YYYY',
  'D MMM, YYYY',
  'DD MMM YYYY',
  'D MMM YYYY',
  'DD MMM YY',
  'D MMM YY',
  'DD MMM, YY',
  'D MMM, YY',
  'YYYY MMM DD',
  'YYYY MMM D',
  'YYYY-MM-DD',
  'YYYY-MM-D',
  'YYYY-MMM-DD',
  'YYYY-MMM-D',
  'DD-MM-YY',
  'D-MM-YY',
  'DD-MM-YYYY',
  'D-MM-YYYY',
  'DD-MMM-YY',
  'D-MMM-YY',
  'DD-MMM-YYYY',
  'D-MMM-YYYY',
  'DD.MM.YYYY',
  'D.MM.YYYY',
  'MMM YYYY',
  'YYYY MMM',
  'YYYY-MM-DDTHH:mm:ss.SSSZ',
  'DD MMMM YYYY',
  'D MMMM YYYY',
  'YYYY',
];

export const parseDate = (dateString: string) => {
  for (const format of dateFormats) {
    const date = moment(dateString, format, true);
    if (date.isValid()) {
      return date;
    }
  }
  return null;
};
