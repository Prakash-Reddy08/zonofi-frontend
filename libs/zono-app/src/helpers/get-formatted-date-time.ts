import moment from 'moment';

export const formatDateTime = (date: string | undefined, time: string) => {
  const parsedDate = moment(date, 'YYYY-MM-DD');
  const parsedTime = moment(time, ['h:mm A', 'HH:mm:ss']);

  if (parsedDate.isValid() && parsedTime.isValid()) {
    return moment(
      `${parsedDate.format('YYYY-MM-DD')} ${parsedTime.format('HH:mm:ss')}`
    ).format('YYYY-MM-DD HH:mm:ss');
  }

  return '';
};
