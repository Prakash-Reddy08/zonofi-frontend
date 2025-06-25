import React, { useEffect, useMemo, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';

export interface TimerComponentProps {
  error: string;
  timeLeft: number;
  uom: string;
  setError: (val: string) => void;
  setLocked: (state: boolean) => void;
}

const TimerComponent: React.FC<TimerComponentProps> = ({
  error,
  timeLeft,
  uom = 'minutes',
  setError,
  setLocked,
}) => {
  const reqTime = useMemo(
    () => (uom === 'minutes' ? timeLeft * 60 : timeLeft),
    [timeLeft, uom]
  );
  const [time, setTime] = useState(reqTime);
  const formatTime = new Date(time * 1000).toISOString().substr(14, 5);
  useEffect(() => {
    let timer: any;
    let startTime = Date.now();
    let elapsedTime = 0;

    const updateTime = () => {
      const currentTime = Date.now();
      elapsedTime += currentTime - startTime;
      startTime = currentTime;
      const updatedTime = reqTime - Math.floor(elapsedTime / 1000);
      if (updatedTime > 0) {
        setTime(updatedTime);
      } else {
        setError('');
        setLocked(false);
        clearInterval(timer);
      }
      console.log('it is running ');
      setTime((prev) => prev - 1);
    };

    timer = setInterval(updateTime, 1000);

    // Initial update
    updateTime();

    return () => {
      clearInterval(timer);
    };
  }, [reqTime]);

  useEffect(() => {
    setTime(reqTime);
  }, [reqTime]);

  return (
    <View>
      <Text
        style={styles.error}
      >{`You have exceeded the maximun of 3 generate OTP attempts. Please try again in ${formatTime} ${uom}.`}</Text>
      {/* {error && <Text style={styles.error}>{error}</Text>} */}
    </View>
  );
};

const styles = StyleSheet.create({
  error: {
    color: 'red',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default TimerComponent;
