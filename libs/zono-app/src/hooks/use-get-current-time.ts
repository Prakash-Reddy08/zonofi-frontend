import React from 'react';
import BackgroundTimer from 'react-native-background-timer';

export const useGetCurrentTime = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const [timer, setTimer] = React.useState(0);
  const timerRef = React.useRef(null);
  const currentTimeRef = React.useRef(null);

  const startTimer = React.useCallback(() => {
    timerRef.current = BackgroundTimer.setInterval(
      () => setTimer((prev) => prev++),
      1000
    );
  }, []);

  React.useEffect(() => {
    currentTimeRef.current = BackgroundTimer.setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      BackgroundTimer.clearInterval(currentTimeRef.current);
      BackgroundTimer.clearInterval(timerRef.current);
    };
  }, []);

  return { currentTime, timer, startTimer };
};
