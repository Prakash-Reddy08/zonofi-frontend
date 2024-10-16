import { TotalWorkingHours } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import BackgroundTimer from 'react-native-background-timer';

export const useGetClockinTime = (
  clockinTime: string,
  clockoutTime: string,
  totalWorkingHours: TotalWorkingHours,
  lastClockinTime?: string
) => {
  const [currentTime, setCurrentTime] = React.useState({ hours: 0, mins: 0 });
  const currentTimeRef = React.useRef<number>(null);

  const getTime = () => {
    const isLastClockinSame = clockinTime === lastClockinTime;
    const startTime = moment(clockinTime, 'HH:mm:ss');
    const currentTime = moment().format('HH:mm:ss');
    const endTime = moment(
      clockoutTime ? clockoutTime : currentTime,
      'HH:mm:ss'
    );
    const duration = moment.duration(endTime.diff(startTime));
    const remainingHours = Math.floor(
      ((duration?.minutes() || 0) + (totalWorkingHours?.minutes || 0)) / 60
    );
    const totalMinutes =
      ((duration?.minutes() || 0) + (totalWorkingHours?.minutes || 0)) % 60;

    const totalHours =
      (duration?.hours() || 0) +
      (totalWorkingHours?.hours || 0) +
      remainingHours;

    return {
      hours: isLastClockinSame ? duration?.hours() || 0 : totalHours,
      mins: isLastClockinSame ? duration?.minutes() || 0 : totalMinutes,
    };
  };

  React.useEffect(() => {
    const performOperation = () => {
      if (clockinTime && clockoutTime) {
        BackgroundTimer.clearInterval(currentTimeRef.current);
        setCurrentTime({
          hours: totalWorkingHours.hours || 0,
          mins: totalWorkingHours.minutes || 0,
        });
        return;
      }

      currentTimeRef.current = BackgroundTimer.setInterval(() => {
        setCurrentTime(getTime());
      }, 1000);
    };

    performOperation();

    return () => {
      BackgroundTimer.clearInterval(currentTimeRef.current);
    };
  }, [clockinTime, clockoutTime]);

  return {
    hours: currentTime.hours,
    mins: currentTime.mins,
  };
};
