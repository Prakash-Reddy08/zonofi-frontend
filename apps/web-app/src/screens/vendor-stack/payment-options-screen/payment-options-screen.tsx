import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import {
  PaymentOptionsRoute,
  UrlParamKeys,
  WEBROUTES,
} from '@zonofi/zono-money-helpers';
import { PaymentOptions } from '@zonofi/zono-money-payment-stack';
import React from 'react';
import { ScrollView } from 'react-native';
import { useNavigate } from 'react-router-dom';

export const PaymentOptionsScreen: React.FC = () => {
  const navigate = useNavigate();

  const navigateTo = (
    route: 'qr' | 'timer',
    params: {
      paymentRequestId: string;
    }
  ) => {
    switch (route) {
      case PaymentOptionsRoute.QR:
        navigate(
          `${WEBROUTES.UPI_QR_CODE_SCREEN}?${UrlParamKeys.PAYMENT_REQUEST_ID}=${params.paymentRequestId}`
        );
        break;
      case PaymentOptionsRoute.TIMER:
        navigate(
          `${WEBROUTES.UPI_VERIFICATION_TIMER_SCREEN}?${UrlParamKeys.PAYMENT_REQUEST_ID}=${params.paymentRequestId}`
        );
        break;
      default:
        break;
    }
  };
  return (
    <LinearBackgroundWrapper
      headerShown={true}
      navigation={WEBROUTES.PAYMENT_SCREEN}
    >
      <ScrollView>
        <PaymentOptions
          navigate={navigateTo}
          navigateToPaymentSuccessScreen={(orderId) => {}}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
