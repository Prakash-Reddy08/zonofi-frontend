import moment from 'moment';

export const getWorkedHours = (
  clockinTime: string,
  clockoutTime: string,
  //   just to re-render
  timer?: number
) => {
  if (!clockinTime) {
    return {
      hours: 0,
      mins: 0,
    };
  }

  const startTime = moment(clockinTime, 'HH:mm:ss');
  const endTime = moment(
    clockoutTime ? clockoutTime : moment().format('HH:mm:ss'),
    'HH:mm:ss'
  );
  const duration = moment.duration(endTime.diff(startTime));

  return {
    hours: duration.hours() || '0',
    mins: duration.minutes() || '0',
  };
};
