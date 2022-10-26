import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { LedgerDetailsScreen, LedgerScreen, OrdersScreen } from '../screens';
import { HomeSideBarStack } from './home-side-bar-stack';
import { HomeStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOMESIDEBARSTACK}
        component={HomeSideBarStack}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.LEDGER_SCREEN}
        component={LedgerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.LEDGER_DETAILS_SCREEN}
        component={LedgerDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
