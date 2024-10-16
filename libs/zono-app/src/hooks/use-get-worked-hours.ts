import { TotalWorkingHours } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import BackgroundTimer from 'react-native-background-timer';

export const useGetWorkedHours = (
  clockinTime: string,
  clockoutTime: string,
  totalWorkingHours: TotalWorkingHours,
  date = moment().format('YYYY-MM-DD')
) => {
  const [currentTime, setCurrentTime] = React.useState({ hours: 0, mins: 0 });
  const currentTimeRef = React.useRef<number>(null);
  const isToday = React.useMemo(
    () => moment(date).isSame(moment(), 'day'),
    [date]
  );
  const getTime = () => {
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

    return {
      hours:
        (duration?.hours() || 0) +
        (totalWorkingHours?.hours || 0) +
        remainingHours,
      mins: totalMinutes,
    };
  };

  React.useEffect(() => {
    const performOperation = () => {
      //  if not today
      if (!isToday) {
        if (clockinTime && clockoutTime) {
          setCurrentTime(getTime());
        }
        return;
      }

      //  if  today
      currentTimeRef.current = BackgroundTimer.setInterval(() => {
        setCurrentTime(getTime());
      }, 1000);

      if (clockoutTime) {
        setCurrentTime(getTime());
        BackgroundTimer.clearInterval(currentTimeRef.current);
      }
    };

    performOperation();

    return () => {
      BackgroundTimer.clearInterval(currentTimeRef.current);
    };
  }, [clockinTime, clockoutTime]);

  return {
    hours: currentTime.hours,
    mins: currentTime.mins,
    isToday,
  };
};
