import moment from 'moment';

export const convertToISTDateTime = (date: string, time?: string): string => {
  if (!date) return '';

  const [day, month, year] = date.split('/');
  const formattedTime = time && time !== 'N/A' ? time : '00:00 AM';

  const fullDateTime = `${day}/${month}/${year} ${formattedTime}`;

  return moment(fullDateTime, 'DD/MM/YYYY hh:mm A').format();
};
