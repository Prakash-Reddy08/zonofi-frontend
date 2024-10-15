import { TotalWorkingHours } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import BackgroundTimer from 'react-native-background-timer';

export const useGetWorkedHours = (
  clockinTime: string,
  clockoutTime: string,
  totalWorkingHours: TotalWorkingHours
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
      hours: (duration.hours() || 0) + (totalWorkingHours?.hours || 0),
      mins: (duration.minutes() || 0) + (totalWorkingHours?.minutes || 0),
    };
  };

  React.useEffect(() => {
    if (clockinTime)
      if (clockoutTime) {
        setCurrentTime({
          hours: totalWorkingHours?.hours || 0,
          mins: totalWorkingHours?.minutes || 0,
        });
      }

    currentTimeRef.current = BackgroundTimer.setInterval(() => {
      setCurrentTime(getTime());
    }, 1000);

    if (clockoutTime) {
      setCurrentTime({
        hours: totalWorkingHours?.hours || currentTime.hours,
        mins: totalWorkingHours?.minutes || currentTime.mins,
      });
      BackgroundTimer.clearInterval(currentTimeRef.current);
    }

    return () => {
      BackgroundTimer.clearInterval(currentTimeRef.current);
    };
  }, [clockinTime, clockoutTime]);

  return {
    hours: currentTime.hours,
    mins: currentTime.mins,
  };
};
