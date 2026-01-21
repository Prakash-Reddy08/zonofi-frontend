import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

export const useGetCurrentTime = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());

    const startTimer = () => {
      if (!intervalRef.current) {
        intervalRef.current = setInterval(updateTime, 1000);
      }
    };

    const stopTimer = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const handleAppStateChange = (state: string) => {
      if (state === 'active') startTimer();
      else stopTimer();
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    );

    startTimer();

    return () => {
      stopTimer();
      subscription.remove();
    };
  }, []);

  return { currentTime };
};
