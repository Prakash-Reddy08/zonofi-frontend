import React from 'react';
import CountDown from 'react-native-countdown-component';
import { Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, fontConfig } from '@zonofi/shared';
import { View } from 'react-native';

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
  console.log(error, timeLeft, uom, 'OtpLockMessage');

  const index = error.indexOf(timeLeft.toString());
  const reqTime = uom === 'minutes' ? timeLeft * 60 : timeLeft;
  return (
    <View style={{ flexDirection: 'row' }}>
      <Text style={styles.error}>
        {error.slice(0, index)}
        <CountDown
          until={reqTime}
          digitStyle={styles.digitBackgroundStyle}
          digitTxtStyle={styles.error}
          onFinish={() => {
            setError('');
            setLocked(false);
          }}
          separatorStyle={styles.error}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        {` minutes.`}
      </Text>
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
