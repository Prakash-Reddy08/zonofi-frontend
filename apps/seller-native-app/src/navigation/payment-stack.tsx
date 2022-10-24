import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  QrCodeScreen,
  PaymentReceiptScreen,
  RecordPaymentScreen,
} from '../screens';
import { PaymentStackParamList } from './stack-param-list';
import { Strings } from '@zonofi/zono-money-helpers';
const Stack = createNativeStackNavigator<PaymentStackParamList>();
type PaymentStackProps = {};

export const PaymentStack: React.FC<PaymentStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN}
        component={RecordPaymentScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.QRCODE_SCREEN}
        component={QrCodeScreen}
        options={{ headerShown: false }}
        
      />
         <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN}
        component={PaymentReceiptScreen}
        options={{ headerShown: false }}
        
      />
    </Stack.Navigator>
  );
};
