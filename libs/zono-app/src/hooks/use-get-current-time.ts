import React from 'react';
import BackgroundTimer from 'react-native-background-timer';

export const useGetCurrentTime = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const currentTimeRef = React.useRef(null);

  React.useEffect(() => {
    currentTimeRef.current = BackgroundTimer.setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      BackgroundTimer.clearInterval(currentTimeRef.current);
    };
  }, []);

  return { currentTime };
};
