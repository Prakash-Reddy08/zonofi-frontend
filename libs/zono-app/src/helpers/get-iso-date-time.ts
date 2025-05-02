import moment from 'moment-timezone';

/**
 * Converts a given date and time string to ISO format with IST offset (+05:30)
 * @param date - in DD/MM/YYYY format
 * @param time - in hh:mm A format (e.g., 2:13 PM), optional
 * @returns formatted ISO string like "2024-10-21T14:13:00+05:30"
 */
export const convertToISTDateTime = (date: string, time?: string): string => {
  if (!date) return '';

  const [day, month, year] = date.split('/');
  const formattedTime = time && time !== 'N/A' ? time : '00:00 AM';

  const fullDateTime = `${day}/${month}/${year} ${formattedTime}`;

  return moment
    .tz(fullDateTime, 'DD/MM/YYYY hh:mm A', 'Asia/Kolkata')
    .format('YYYY-MM-DDTHH:mm:ssZ');
};
