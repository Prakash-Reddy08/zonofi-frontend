import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { CustomerProfileScreen, CustomersScreen } from '../screens';
import {
  CustomerSideStackHeader,
  CustomerStackHeader,
} from '@zonofi/seller-customer-stack';
import { CustomerStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<CustomerStackParamList>();
type CustomerStackProps = {};

export const CustomerStack: React.FC<CustomerStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CUSTOMERS_SCREEN}
        component={CustomersScreen}
        options={{
          header: () => {
            return <CustomerSideStackHeader />;
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CUSTOMER_PROFILE_SCREEN}
        component={CustomerProfileScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <CustomerStackHeader
                title="Customer Profile"
                navigation={navigation}
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
