import React from 'react';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import { FeedsScreen, PrincipalScreen, ZonoMoneyScreen } from '../screens';
import { HomeStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Header } from '@zonofi/seller-home-stack';

const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN}
        component={PrincipalScreen}
        options={{ headerShown: false }}
      /> */}
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.FEEDS_SCREEN}
        component={FeedsScreen}
        options={{ header: () => <Header name="Mahesh Trading" /> }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
