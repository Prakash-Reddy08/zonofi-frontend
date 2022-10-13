import React from 'react';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { QrCodeScreen, RecordPaymentScreen } from '../screens';
import { PaymentStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Strings } from '@zonofi/seller-utilities';

const Stack = createNativeStackNavigator<PaymentStackParamList>();
type PaymentStackProps = {};

export const PaymentStack: React.FC<PaymentStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.QRCODE_SCREEN}
        component={QrCodeScreen}
        options={{ title: Strings.QR_CODE }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN}
        component={RecordPaymentScreen}
      />
    </Stack.Navigator>
  );
};
