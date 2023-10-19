import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { useEffect, useMemo, useState } from 'react';

/* eslint-disable-next-line */
export interface OtpLockMessageProps {
  error: string;
  onFinish: () => void;
  timeLeft?: number;
  uom?: string;
}

export const OtpLockMessage: React.FC<OtpLockMessageProps> = ({
  onFinish,
  timeLeft = 0,
  uom = 'minutes',
}) => {
  const reqTime = useMemo(
    () => (uom === 'minutes' ? timeLeft * 60 : timeLeft),
    [timeLeft, uom]
  );

  // time in seconds
  const [time, setTime] = useState(reqTime);

  const formatTime = useMemo(() => {
    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;
    return `${minutes < 10 ? '0' : ''}${minutes}:${
      remainingSeconds < 10 ? '0' : ''
    }${remainingSeconds}`;
  }, [time]);

  useEffect(() => {
    if (time > 0) {
      const timer = setInterval(() => {
        setTime(time - 1);
      }, 1000);

      return () => {
        clearInterval(timer);
      };
    } else {
      // Call the onFinish when the timer reaches 0
      onFinish();
    }
  }, [time]);

  useEffect(() => {
    setTime(reqTime);
  }, [reqTime]);

  return (
    <View style={{ flexDirection: 'row' }}>
      <Text
        style={[
          globalStyles.poppinRegular12,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].normalRed },
        ]}
      >
        {Strings.LOCK_SCREEN_MESSAGE}{' '}
        <Text
          style={[
            globalStyles.poppinRegular12,
            globalStyles.textAlignCenter,
            { color: colors['lightTheme'].normalRed },
          ]}
        >
          {formatTime}{' '}
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular12,
            globalStyles.textAlignCenter,
            { color: colors['lightTheme'].normalRed },
          ]}
        >
          {Strings.MINUTES}
        </Text>
      </Text>
    </View>
  );
};
