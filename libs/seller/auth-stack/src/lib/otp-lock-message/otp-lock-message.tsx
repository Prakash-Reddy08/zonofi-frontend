import React, { useEffect } from 'react';
import CountDown from 'react-native-countdown-component';
import { Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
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

  const reqTime = uom === 'minutes' ? timeLeft * 60 : timeLeft;
  const errorMessageArr = error.split('\n');

  const location = useLocation();
  const navigate = useNavigate();

  return (
    <View>
      <Text style={styles.error}>
        {Strings.LOCK_SCREEN_MESSAGE}{' '}
        <CountDown
          until={reqTime}
          digitStyle={styles.digitBackgroundStyle}
          digitTxtStyle={styles.error}
          onFinish={() => {
            setError('');
            setLocked(false);
            if(location.pathname === "/otp"){
             navigate("/login")
            }
          }}
          separatorStyle={styles.error}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        {` minutes.`}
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
