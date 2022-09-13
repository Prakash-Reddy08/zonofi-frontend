import * as React from "react";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import { FeedsScreen, PrincipalScreen, ZonoMoneyScreen } from '../screens';
import { HomeStackParamList } from './stack-param-list';

const Tab = createBottomTabNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN}
        component={PrincipalScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.FEEDS_SCREEN}
        component={FeedsScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
};
