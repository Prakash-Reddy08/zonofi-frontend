import React from 'react';
import { AppState } from 'react-native';

export const useGetCurrentTime = () => {
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const appState = React.useRef(AppState.currentState);
  const intervalRef = React.useRef(null);

  // Cleanup the interval on component unmount
  React.useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(intervalRef.current);
  }, []); // Empty dependency arra

  // Handle when the app is backgrounded/foregrounded
  React.useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // Sync time immediately when the app comes to the foreground
        setCurrentTime(new Date());
      }
      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    );

    return () => {
      if (subscription) subscription.remove();
    };
  }, []);

  return { currentTime };
};
