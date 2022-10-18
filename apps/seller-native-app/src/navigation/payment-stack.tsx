import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { PaymentReceiptScreen, RecordPaymentScreen } from '../screens';
import { PaymentStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<PaymentStackParamList>();
type PaymentStackProps = {};

export const PaymentStack: React.FC<PaymentStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN}
        component={PaymentReceiptScreen}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN}
        component={RecordPaymentScreen}
      />
    </Stack.Navigator>
  );
};
