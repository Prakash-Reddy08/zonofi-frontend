import React, { useEffect, useMemo, useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Strings, colors, fontConfig } from '@zonofi/shared';
import { View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface OtpLockMessageProps {
  error: string;
  setError: (val: string) => void;
  setLocked: (state: boolean) => void;
  timeLeft?: number;
  uom?: string;
}

export const OtpLockMessage: React.FC<OtpLockMessageProps> = ({
  error,
  setError,
  setLocked,
  timeLeft = 0,
  uom = 'minutes',
}) => {
  const reqTime = useMemo(
    () => (uom === 'minutes' ? timeLeft * 60 : timeLeft),
    [timeLeft, uom]
  );
  const [time, setTime] = useState(reqTime);
  const formatTime = useMemo(() => {
    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  }, [time]);

  const location = useLocation();
  const navigate = useNavigate();

  const errorMessageArr = error.split('\n');

  useEffect(() => {
    let timer: any;
    let startTime = Date.now();
    let elapsedTime = 0;

    const updateTime = () => {
      const currentTime = Date.now();
      elapsedTime += (currentTime - startTime);
      startTime = currentTime;
      const updatedTime = reqTime - Math.floor(elapsedTime / 1000);
      if (updatedTime > 0) {
        setTime(updatedTime);
      } else {
        setError('');
        setLocked(false);
        if (location.pathname === '/otp' || location.pathname === '/mfa-otp') {
          navigate('/login');
        }
        clearInterval(timer);
      }
    };

    timer = setInterval(updateTime, 1000);

    // Initial update
    updateTime();

    return () => {
      clearInterval(timer);
    };
  }, [reqTime, location.pathname, error]);


  useEffect(() => {
    setTime(reqTime);
  }, [reqTime]);

  return (
    <View>
      <Text style={styles.error}>
        {`${Strings.LOCK_SCREEN_MESSAGE} ${formatTime} minutes.`}
      </Text>
      {errorMessageArr?.[1] && (
        <Text style={styles.error}>{errorMessageArr?.[1]}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 16,
  },
  error: {
    fontSize: 14,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    lineHeight: 16,
    paddingVertical: hp(1),
  },
});

export default OtpLockMessage;
