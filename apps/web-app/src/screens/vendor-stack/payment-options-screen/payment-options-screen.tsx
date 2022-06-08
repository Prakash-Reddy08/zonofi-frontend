import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { PaymentOptions } from '@zonofi/payment-stack';
import React from 'react';
import { ScrollView } from 'react-native';

export const PaymentOptionsScreen: React.FC = () => {
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <PaymentOptions navigateToPaymentSuccessScreen={(orderId) => {}} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
