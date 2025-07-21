import { TotalWorkingHours } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { AppState, AppStateStatus } from 'react-native';

export const useGetWorkedHours = (
  clockinTime: string,
  clockoutTime: string,
  totalWorkingHours: TotalWorkingHours,
  date = moment().format('YYYY-MM-DD')
) => {
  const [currentTime, setCurrentTime] = React.useState({ hours: 0, mins: 0 });
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);
  const appStateRef = React.useRef(AppState.currentState);

  const isToday = React.useMemo(
    () => moment(date).isSame(moment(), 'day'),
    [date]
  );

  const getTime = () => {
    const startTime = moment(clockinTime);
    const now = moment();
    const endTime = clockoutTime ? moment(clockoutTime) : now;
    const duration = moment.duration(endTime.diff(startTime));

    const totalMinutes =
      ((duration.minutes() || 0) + (totalWorkingHours?.minutes || 0)) % 60;

    return {
      hours: Math.floor(duration.asHours() || 0),
      mins: totalMinutes,
    };
  };

  const startTimer = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(getTime());
      }, 1000);
    }
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  React.useEffect(() => {
    if (!isToday) {
      if (clockinTime && clockoutTime) {
        setCurrentTime(getTime());
      }
      return;
    }

    if (clockoutTime) {
      setCurrentTime(getTime());
      return;
    }

    // Start the timer
    startTimer();

    return () => stopTimer();
  }, [clockinTime, clockoutTime, isToday]);

  React.useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (
        appStateRef.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        if (isToday && !clockoutTime) {
          startTimer();
        }
      } else {
        stopTimer();
      }
      appStateRef.current = nextAppState;
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    );

    return () => {
      subscription.remove();
      stopTimer();
    };
  }, [isToday, clockoutTime]);

  return {
    hours: currentTime.hours,
    mins: currentTime.mins,
    isToday,
  };
};
