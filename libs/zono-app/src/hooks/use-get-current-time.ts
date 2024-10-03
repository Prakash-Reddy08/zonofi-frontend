import React from 'react';
import BackgroundTimer from 'react-native-background-timer';

export const useGetCurrentTime = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const intervalId = BackgroundTimer.setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      BackgroundTimer.clearInterval(intervalId);
    };
  }, []);

  return { currentTime };
};
