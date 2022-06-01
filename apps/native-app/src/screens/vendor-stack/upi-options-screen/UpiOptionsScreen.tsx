import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ScrollView } from 'react-native';
import { PaymentOptions } from '@zonofi/payment-stack';
import { ROUTES } from '@zonofi/helpers';

export const UpiOptionsScreen: React.FC<
  VendorStackNavProps<'UpiOptionsScreen'>
> = ({ navigation }) => {
  const navigateToPaymentSuccessScreen = (orderId: string) => {
    navigation.navigate(ROUTES.VENDORSTACK, {
      screen: ROUTES.PAYMENT_SUCCESS_SCREEN,
      params: {
        orderId: orderId,
      },
    });
  };
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <PaymentOptions
          navigateToPaymentSuccessScreen={(orderId) =>
            navigateToPaymentSuccessScreen(orderId)
          }
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
