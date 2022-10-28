import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { HomeSideBarStack } from './home-side-bar-stack';
import {
  ClaimsScreen,
  HomeScreen,
  ChequeBookScreen,
  OrdersScreen,
  LedgerDetailsScreen,
  LedgerScreen,
} from '../screens';
import { HomeStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHEQUEBOOK_SCREEN}
        component={ChequeBookScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CLAIMS_SCREEN}
        component={ClaimsScreen}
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
