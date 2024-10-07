import moment from 'moment';
import React from 'react';
import BackgroundTimer from 'react-native-background-timer';

export const useGetWorkedHours = (
  clockinTime: string,
  clockoutTime: string
) => {
  const [currentTime, setCurrentTime] = React.useState({ hours: 0, mins: 0 });
  const currentTimeRef = React.useRef(null);

  const getTime = () => {
    const startTime = moment(clockinTime, 'HH:mm:ss');
    const currentTime = moment().format('HH:mm:ss');
    const endTime = moment(
      clockoutTime ? clockoutTime : currentTime,
      'HH:mm:ss'
    );
    const duration = moment.duration(endTime.diff(startTime));
    return {
      hours: duration.hours() || 0,
      mins: duration.minutes() || 0,
    };
  };

  React.useEffect(() => {
    if (clockinTime)
      if (clockoutTime) {
        setCurrentTime(getTime());
      }

    currentTimeRef.current = BackgroundTimer.setInterval(() => {
      setCurrentTime(getTime());
    }, 1000);

    if (clockoutTime) {
      BackgroundTimer.clearInterval(currentTimeRef.current);
    }

    return () => {
      BackgroundTimer.clearInterval(currentTimeRef.current);
    };
  }, [clockinTime, clockinTime]);

  return {
    hours: currentTime.hours,
    mins: currentTime.mins,
  };
};
