import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  ManualPaymentScreen,
  PaymentReceiptScreen,
  QrCodeScreen,
  RecordPaymentScreen,
} from '../screens';
import { RecordPaymentStackParamList } from './stack-param-list';
import { PaymentStackHeader } from '@zonofi/seller-payment-stack';
const Stack = createNativeStackNavigator<RecordPaymentStackParamList>();
type RecordPaymentStackProps = {};

export const RecordPaymentStack: React.FC<RecordPaymentStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN}
        component={RecordPaymentScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <PaymentStackHeader
                title="Record Payment"
                onBackPress={() =>
                  navigation.navigate(
                    SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
                    {
                      screen: SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK,
                    }
                  )
                }
                isVisible={false}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.QRCODE_SCREEN}
        component={QrCodeScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <PaymentStackHeader
                title="Qr Code"
                isVisible={false}
                onBackPress={() =>
                  navigation.navigate(
                    SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
                    {
                      screen: SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK,
                    }
                  )
                }
              />
            );
          },
        }}
      />

      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.MANUAL_PAYMENT_SCREEN}
        component={ManualPaymentScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <PaymentStackHeader
                title="Record Payment"
                onBackPress={() =>
                  navigation.navigate(
                    SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
                    {
                      screen: SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK,
                    }
                  )
                }
                isVisible={false}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN}
        component={PaymentReceiptScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <PaymentStackHeader
                onBackPress={() =>
                  navigation.navigate(
                    SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
                    {
                      screen: SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK,
                    }
                  )
                }
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
