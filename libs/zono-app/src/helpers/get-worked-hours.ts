import moment from 'moment';

export const getWorkedHours = (
  clockinTime: string,
  clockoutTime: string,
  //   just to re-render
  timer: number
) => {
  if (!clockinTime) {
    return {
      hours: 0,
      mins: 0,
    };
  }

  if (clockoutTime) {
    return {
      hours: moment(clockoutTime, 'HH:mm:ss').diff(
        moment(clockinTime, 'HH:mm:ss'),
        'hours'
      ),
      mins: moment(clockoutTime, 'HH:mm:ss').diff(
        moment(clockinTime, 'HH:mm:ss'),
        'minutes'
      ),
    };
  }
  return {
    hours: moment().diff(moment(clockinTime, 'HH:mm:ss'), 'hours'),
    mins: moment().diff(moment(clockinTime, 'HH:mm:ss'), 'minutes'),
  };
};
