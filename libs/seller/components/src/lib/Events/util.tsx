import moment from 'moment';

const months = moment.months();
const monthsShort = moment.monthsShort();
const weekdays = moment.weekdays();
const weekdaysShort = moment.weekdaysShort();

const getEventsDate = (d) => {
  const date = d.format('DD');
  const month = d.month();
  const year = d.format('YYYY');
  // Preferance would have been YYYY-MM-DD, but this is kept to match Backend date
  const id = `${d.format('MM')}-${date}-${year}`;
  return {
    _date: d,
    id,
    weekday: weekdays[d.day()],
    weekdayShort: weekdaysShort[d.day()],
    month: months[month],
    monthShort: monthsShort[month],
    date,
    year,
  };
};

export const getToday = () => {
  const date = moment();
  return getEventsDate(date);
};

export const getPreviousDate = (date) => {
  const prevDate = date.subtract(1, 'days');
  return getEventsDate(prevDate);
};

const getEventsMonth = (inputDate) => {
  const data = [];
  let date = inputDate;
  const currentMonth = date.month;
  while (date.month === currentMonth) {
    data.push(date);
    date = getPreviousDate(date._date);
  }
  return data;
};

export const getCurrentMonth = () => {
  const date = getToday();
  return getEventsMonth(date);
};

export const getPreviousMonth = (date) => {
  const newDate = getPreviousDate(date);
  return getEventsMonth(newDate);
};

export const populateDates = (endDate, startDate) => {
  const data = [];
  let momentEndDate = moment(endDate, 'MM-DD-YYYY');
  const momentStartDate = moment(startDate, 'MM-DD-YYYY');
  let eventStartDate = getEventsDate(momentStartDate);

  // If there are no events, populate minimum 10 dates
  const tempDate = momentStartDate.subtract(10, 'days');
  // check if startDate is after endDate,
  momentEndDate = momentEndDate.isAfter(tempDate, 'day')
    ? tempDate
    : momentEndDate;

  const eventEndDate = getEventsDate(momentEndDate);
  data.push(eventStartDate);
  while (eventStartDate.id !== eventEndDate.id) {
    eventStartDate = getPreviousDate(moment(eventStartDate.id, 'MM-DD-YYYY'));
    data.push(eventStartDate);
  }
  return data;
};
