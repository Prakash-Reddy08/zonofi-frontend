import { TotalWorkingHours } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { AppState, AppStateStatus } from 'react-native';

export const useGetClockinTime = (
  clockinTime: string,
  clockoutTime: string,
  totalWorkingHours: TotalWorkingHours,
  lastClockinTime?: string
) => {
  const [currentTime, setCurrentTime] = React.useState({ hours: 0, mins: 0 });
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);
  const appStateRef = React.useRef(AppState.currentState);

  const getTime = () => {
    const isLastClockinSame = clockinTime === lastClockinTime;
    const startTime = moment(clockinTime);
    const now = moment();
    const endTime = moment(clockoutTime ? clockoutTime : now);
    const duration = moment.duration(endTime.diff(startTime));

    const totalMinutes =
      ((duration.minutes() || 0) + (totalWorkingHours.minutes || 0)) % 60;
    const remainingHours = Math.floor(
      ((duration.minutes() || 0) + (totalWorkingHours.minutes || 0)) / 60
    );
    const totalHours =
      Math.floor(duration.asHours() || 0) +
      (totalWorkingHours.hours || 0) +
      remainingHours;

    return {
      hours: isLastClockinSame
        ? Math.floor(duration.asHours() || 0)
        : totalHours,
      mins: isLastClockinSame ? duration.minutes() || 0 : totalMinutes,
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
    if (clockinTime && clockoutTime) {
      stopTimer();
      setCurrentTime({
        hours: totalWorkingHours.hours || 0,
        mins: totalWorkingHours.minutes || 0,
      });
      return;
    }

    startTimer();

    return () => {
      stopTimer();
    };
  }, [clockinTime, clockoutTime]);

  React.useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (
        appStateRef.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        if (!clockoutTime) startTimer();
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
  }, [clockoutTime]);

  return {
    hours: currentTime.hours,
    mins: currentTime.mins,
  };
};
