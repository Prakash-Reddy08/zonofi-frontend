import React from 'react';
import { BottomNavigationStackParamList } from './stack-param-list';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import { HomeStack } from './home-stack';
import { ChannelsStack } from './channels-stack';
import { PrincipalStack } from './principal-stack';
import { ZonoMoneyStack } from './zono-money-stack';
import { MoreStack } from './more-stack';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type BottomNavigationStackProps = {};

export const BottomNavigationStack: React.FC<
  BottomNavigationStackProps
> = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOMESTACK}
        component={HomeStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK}
        component={ChannelsStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPALSTACK}
        component={PrincipalStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.ZONOMONEYSTACK}
        component={ZonoMoneyStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.MORESTACK}
        component={MoreStack}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
};
