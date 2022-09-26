import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { ScrollView } from 'react-native';
import { PaymentOptions } from '@zonofi/zono-money-payment-stack';
import { PaymentOptionsRoute, ROUTES } from '@zonofi/zono-money-helpers';

export const UpiOptionsScreen: React.FC<
  VendorStackNavProps<'UpiOptionsScreen'>
> = ({ navigation }) => {
  const navigateToPaymentSuccessScreen = (orderId: string) => {
    navigation.replace(ROUTES.VENDORSTACK, {
      screen: ROUTES.PAYMENT_SUCCESS_SCREEN,
      params: {
        orderId: orderId,
      },
    });
  };

  const navigateTo = (
    route: 'qr' | 'timer',
    params: {
      paymentRequestId: string;
    }
  ) => {
    switch (route) {
      case PaymentOptionsRoute.QR:
        navigation.navigate(ROUTES.UPI_QR_CODE_SCREEN, {
          paymentRequestId: params.paymentRequestId,
        });
        break;
      case PaymentOptionsRoute.TIMER:
        navigation.navigate(ROUTES.UPI_VERIFICATION_TIMER_SCREEN, {
          paymentRequestId: params.paymentRequestId,
        });
      default:
        break;
    }
  };
  return (
    <LinearBackgroundWrapper headerShown={true}>
      <ScrollView>
        <PaymentOptions
          navigateToPaymentSuccessScreen={(orderId) =>
            navigateToPaymentSuccessScreen(orderId)
          }
          navigate={navigateTo}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
