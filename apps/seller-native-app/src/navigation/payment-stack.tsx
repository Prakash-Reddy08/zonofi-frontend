import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  ManualPaymentScreen,
  PaymentReceiptScreen,
  QrCodeScreen,
  RecordPaymentScreen,
  PaymentsScreen,
  PaymentDetailsScreen,
} from '../screens';
import { PaymentStackParamList } from './stack-param-list';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  CustomerPaymentStackPaymentsHeader,
  PaymentDetailsHeader,
  PaymentStackHeader,
} from '@zonofi/seller-payment-stack';
const Stack = createNativeStackNavigator<PaymentStackParamList>();
type PaymentStackProps = {};

export const PaymentStack: React.FC<PaymentStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PAYMENTS_SCREEN}
        component={PaymentsScreen}
        options={{
          header: ({ navigation }) => {
            return <CustomerPaymentStackPaymentsHeader />;
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PAYMENT_DETAILS_SCREEN}
        component={PaymentDetailsScreen}
        options={{
          header: ({ navigation, route }) => {
            return (
              <PaymentDetailsHeader
                //@ts-ignore
                paymentRequestId={route?.params?.paymentId}
                navigation={navigation}
                title="Payment Details"
                onBackPress={() =>
                  //@ts-ignore
                  route.params?.fromCustomer
                    ? navigation.navigate(
                        SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK,
                        {
                          screen:
                            SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN,
                        }
                      )
                    : navigation.navigate(
                        SELLER_NATIVE_APP_ROUTES.PAYMENTS_SCREEN
                      )
                }
              />
            );
          },
        }}
      />
      {/* <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN}
        component={RecordPaymentScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <PaymentStackHeader
                navigation={navigation}
                title="Record Payment"
                buttonText="Share"
                onBackPress={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
                    screen: SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN,
                  })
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
                navigation={navigation}
                title="Qr Code"
                isVisible={false}
                onBackPress={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
                    screen: SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN,
                  })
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
                navigation={navigation}
                title="Record Payment"
                onBackPress={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
                    screen: SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN,
                  })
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
                navigation={navigation}
                onBackPress={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
                    screen: SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN,
                  })
                }
              />
            );
          },
        }}
      /> */}
    </Stack.Navigator>
  );
};
