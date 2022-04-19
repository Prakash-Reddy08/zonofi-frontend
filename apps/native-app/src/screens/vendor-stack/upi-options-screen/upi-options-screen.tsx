import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React, { useEffect, useRef, useState } from 'react';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { ScrollView } from 'react-native-gesture-handler';
import {
  PaymentErrorBottomSheetModal,
  UpiOptions,
} from '@zonofi/payment-stack';
import { PaymentErrorBottomSheetModalRef, ROUTES } from '@zonofi/helpers';
import { useBottomSheetModal } from '@gorhom/bottom-sheet';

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
        <UpiOptions navigateToPaymentSuccessScreen={(orderId) =>
            navigateToPaymentSuccessScreen(orderId)
          }/>
      </ScrollView>
     
    </LinearBackgroundWrapper>
  );
};
