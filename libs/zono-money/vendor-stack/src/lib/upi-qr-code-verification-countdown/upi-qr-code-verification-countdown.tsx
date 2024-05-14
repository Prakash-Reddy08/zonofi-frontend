import { colors, fontConfig } from '@zonofi/zono-money-design-system';
import {
  PaymentRequestStatusEnum,
  usePaymentVerificationTimer,
} from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import CountDown from 'react-native-countdown-component';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UpiQrCodeVerificationCountdownProps {
  time: number;
  paymentRequestId: string;
  navigate: (status: PaymentRequestStatusEnum) => void;
}
const FIVE_SECONDS = 5000;

export const UpiQrCodeVerificationCountdown: React.FC<
  UpiQrCodeVerificationCountdownProps
> = ({ time, paymentRequestId, navigate }) => {
  const { paymentResponse, getPaymentRequest, onTimerComplete } =
    usePaymentVerificationTimer(navigate, paymentRequestId);

  React.useEffect(() => {
    const timer = setInterval(() => {
      getPaymentRequest();
    }, FIVE_SECONDS);

    return () => clearInterval(timer);
  }, [paymentResponse]);

  return (
    <CountDown
      until={300}
      // @ts-ignore
      digitStyle={styles.digitBackgroundStyle}
      digitTxtStyle={styles.digitTextStyle}
      onFinish={() => {
        onTimerComplete();
      }}
      separatorStyle={styles.seperatorStyle}
      timeToShow={['M', 'S']}
      showSeparator
      timeLabels={{ m: '', s: '' }}
    />
  );
};

const styles = StyleSheet.create({
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
    marginTop: hp(2),
  },
  digitTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontSize: 30,
  },
  seperatorStyle: { color: 'white', marginTop: hp(2) },
});
