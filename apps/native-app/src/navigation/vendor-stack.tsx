import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '@zonofi/helpers';
import React from 'react';
import {
  PaymentLoadingScreen,
  PaymentSuccessScreen,
  SplashScreen,
  VendorDetailScreen,
  VendorHomeScreen,
  InvoiceScreen,
  VendorPaymentDetailsScreen,
  VendorPaymentScreen,
} from '../screens';
import { OtpScreen, LoginScreen } from '../screens';
import { UpiOptionsScreen } from '../screens/vendor-stack/upi-options-screen/upi-options-screen';
import { VendorStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<VendorStackParamList>();
type VendorStackProps = {};

export const VendorStack: React.FC<VendorStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={'VendorPaymentScreen'}
        component={VendorPaymentScreen}
      />
      <Stack.Screen
        name={'VendorPaymentDetailsScreen'}
        component={VendorPaymentDetailsScreen}
      />
      <Stack.Screen
        name={'VendorHomeScreen'}
        component={VendorHomeScreen}
      />
      <Stack.Screen
        name={'VendorDetailScreen'}
        component={VendorDetailScreen}
      />
      <Stack.Screen
        name={'PaymentSuccessScreen'}
        component={PaymentSuccessScreen}
      />
      <Stack.Screen
        name={'PaymentLoadingScreen'}
        component={PaymentLoadingScreen}
      />
      <Stack.Screen
        name={'InvoiceScreen'}
        component={InvoiceScreen}
      />
      <Stack.Screen
        name={'UpiOptionsScreen'}
        component={UpiOptionsScreen}
      />
    </Stack.Navigator>
  );
};
