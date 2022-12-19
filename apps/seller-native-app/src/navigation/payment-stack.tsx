import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { PaymentsScreen, PaymentDetailsScreen } from '../screens';
import { PaymentStackParamList } from './stack-param-list';
import {
  CustomerPaymentStackPaymentsHeader,
  PaymentDetailsHeader,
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
                    : //@ts-ignore
                    route.params?.fromNotifications
                    ? navigation.navigate(
                        SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
                        {
                          screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
                        }
                      )
                    : navigation.navigate(
                        SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
                        { screen: SELLER_NATIVE_APP_ROUTES.PAYMENTS_SCREEN }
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
