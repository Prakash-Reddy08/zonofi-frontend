import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '@zonofi/helpers';
import React from 'react';
import {
  PaymentLoadingScreen,
  PaymentSuccessScreen,
  SplashScreen,
  VendorDetailScreen,
  VendorHomeScreen,
  VendorPaymentDetailsScreen,
  VendorPaymentScreen,
  VendorInvoiceScreen,
} from '../screens';
import { OtpScreen, LoginScreen } from '../screens';
import { VendorStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<VendorStackParamList>();
// eslint-disable-next-line @typescript-eslint/ban-types
type VendorStackProps = {};

export const VendorStack: React.FC<VendorStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={'VendorInvoiceScreen'}
        component={VendorInvoiceScreen}
        // options={{headerShown:false}}
      />
      <Stack.Screen
        name={'VendorPaymentScreen'}
        component={VendorPaymentScreen}
        // options={{headerShown:false}}
      />
      <Stack.Screen
        name={'VendorPaymentDetailsScreen'}
        component={VendorPaymentDetailsScreen}
        // options={{headerShown:false}}
      />
      <Stack.Screen
        name={'VendorHomeScreen'}
        component={VendorHomeScreen}
        // options={{headerShown:false}}
      />
      <Stack.Screen
        name={'VendorDetailScreen'}
        component={VendorDetailScreen}
        // options={{headerShown:false}}
      />
      <Stack.Screen
        name={'PaymentSuccessScreen'}
        component={PaymentSuccessScreen}
        // options={{headerShown:false}}
      />
      <Stack.Screen
        name={'PaymentLoadingScreen'}
        component={PaymentLoadingScreen}
        // options={{headerShown:false}}
      />
    </Stack.Navigator>
  );
};
