import { colors, CountdownTimer, fontConfig } from '@zonofi/design-system';
import {
  formatTimeToDigitalString,
  PaymentRequestStatusEnum,
  Strings,
  usePaymentVerificationTimer,
} from '@zonofi/helpers';
import { useLazyGetPaymentQuery } from '@zonofi/store';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';

/* eslint-disable-next-line */
export interface UpiVerificationTimerProps {
  navigate: (status: PaymentRequestStatusEnum) => void;
  paymentRequestId: string | null;
}

const TEN_SECONDS = 10000;

export const UpiVerificationTimer: React.FC<UpiVerificationTimerProps> = ({
  navigate,
  paymentRequestId,
}) => {
  const {
    paymentResponse,
    getPaymentRequest,
    onTimerComplete,
    timerCompleted,
  } = usePaymentVerificationTimer(TEN_SECONDS, navigate, paymentRequestId);
  // const [timerCompleted, setTimerCompleted] = React.useState(false);
  // const [getPayment, paymentResponse] = useLazyGetPaymentQuery();

  React.useEffect(() => {
    const timer = setInterval(() => {
      getPaymentRequest();
    }, TEN_SECONDS);

    return () => {
      clearInterval(timer);
    };
  }, [paymentResponse]);

  // const onPaymentSuccess = (id: string, status: string) => {
  //   switch (status) {
  //     case PaymentRequestStatusEnum.SUCCESS:
  //       navigate(PaymentRequestStatusEnum.SUCCESS);
  //       break;
  //     case PaymentRequestStatusEnum.PENDING:
  //       if (timerCompleted) {
  //         navigate(PaymentRequestStatusEnum.FAILED);
  //       } else {
  //         getPayment(id);
  //       }
  //       break;
  //     default:
  //       navigate(PaymentRequestStatusEnum.FAILED);
  //       break;
  //   }
  // };

  // const getPaymentRequest = () => {
  //   if (paymentResponse.isSuccess && paymentResponse.data && paymentRequestId) {
  //     onPaymentSuccess(paymentRequestId, paymentResponse.data.status);
  //   } else if (paymentResponse.isError) {
  //     navigate(PaymentRequestStatusEnum.FAILED);
  //   } else {
  //     if (paymentRequestId) {
  //       getPayment(paymentRequestId);
  //     }
  //   }
  // };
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
      strokeColor={colors.blackLinearGradient.secondcolor}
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
