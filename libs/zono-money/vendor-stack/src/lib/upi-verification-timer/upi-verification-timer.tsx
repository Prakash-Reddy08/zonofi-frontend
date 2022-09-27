import {
  colors,
  CountdownTimer,
  fontConfig,
} from '@zonofi/zono-money-design-system';
import {
  formatTimeToDigitalString,
  PaymentRequestStatusEnum,
  Strings,
  usePaymentVerificationTimer,
} from '@zonofi/zono-money-helpers';
import { useLazyGetPaymentQuery } from '@zonofi/zono-money-store';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';

/* eslint-disable-next-line */
export interface UpiVerificationTimerProps {
  navigate: (status: PaymentRequestStatusEnum) => void;
  paymentRequestId: string | null;
}

const FIVE_SECONDS = 5000;

export const UpiVerificationTimer: React.FC<UpiVerificationTimerProps> = ({
  navigate,
  paymentRequestId,
}) => {
  const { paymentResponse, getPaymentRequest, onTimerComplete } =
    usePaymentVerificationTimer(navigate, paymentRequestId);

  React.useEffect(() => {
    const timer = setInterval(() => {
      getPaymentRequest();
    }, FIVE_SECONDS);

    return () => {
      clearInterval(timer);
    };
  }, [paymentResponse]);

  return (
    <CountdownTimer
      duration={300}
      timerSize={210}
      onTimerComplete={() => {
        onTimerComplete();
      }}
      colors={[
        colors.textLinearGradientColor.secondColor,
        colors.textLinearGradientColor.firstColor,
      ]}
      direction={'vertical'}
      offsets={[0.6, 0.8]}
      strokeColor={`#${colors.blackLinearGradient.firstcolor.replace('#', '')}`}
      component={(time) => (
        <>
          <View style={styles.timerContainer}>
            <Text style={styles.time}>{formatTimeToDigitalString(time)}</Text>
          </View>
          <Text style={styles.expire}>{Strings.PAYMENT_EXPIRE_5}</Text>
        </>
      )}
    />
  );
};

const styles = StyleSheet.create({
  time: {
    fontSize: 46,
    ...fontConfig.default.circularStdBold,
    color: colors.zonoWhite.color,
  },
  timerContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  expire: {
    fontSize: 8,
    ...fontConfig.default.circularStdBold,
    color: colors.zonoWhite.color,
  },
});
