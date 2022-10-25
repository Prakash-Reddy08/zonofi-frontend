import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { OrdersScreen } from '../screens';
import { HomeSideStack } from './home-side-stack';
import { HomeStackParamList } from './stack-param-list';


const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOMESIDESTACK}
        component={HomeSideStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
