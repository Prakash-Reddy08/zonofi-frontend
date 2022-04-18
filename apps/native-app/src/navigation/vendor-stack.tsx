import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors, fontConfig, Header } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import {
  PaymentLoadingScreen,
  PaymentSuccessScreen,
  VendorDetailScreen,
  InvoiceScreen,
  VendorPaymentDetailsScreen,
  VendorPaymentScreen,
  VendorScreen,
  UpiOptionsScreen,
} from '../screens';
import { VendorStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<VendorStackParamList>();
type VendorStackProps = {};

export const VendorStack: React.FC<VendorStackProps> = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ navigation }) => <Header navigation={navigation} />,
      }}
    >
      <Stack.Screen
        name={'VendorHomeScreen'}
        component={VendorScreen}
        options={{
          header: ({ navigation }) => (
            <Header
              navigation={navigation}
              headerRight={Strings.ADD_INVOICE.toLocaleUpperCase()}
            />
          ),
        }}
      />
      <Stack.Screen
        name={'VendorPaymentScreen'}
        component={VendorPaymentScreen}
      />
      <Stack.Screen
        name={'VendorPaymentDetailsScreen'}
        component={VendorPaymentDetailsScreen}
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
      <Stack.Screen name={'InvoiceScreen'} component={InvoiceScreen} />
      <Stack.Screen name={'UpiOptionsScreen'} component={UpiOptionsScreen} />
    </Stack.Navigator>
  );
};
