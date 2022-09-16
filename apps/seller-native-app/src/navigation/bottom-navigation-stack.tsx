import React from 'react';
import { BottomNavigationStackParamList } from './stack-param-list';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import { HomeStack } from './home-stack';
import { ChannelsStack } from './channels-stack';
import { PrincipalStack } from './principal-stack';
import { ZonoMoneyStack } from './zono-money-stack';
import { MoreStack } from './more-stack';
import { StyleSheet } from 'react-native';
import { colors } from '@zonofi/seller-app-design-system';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type BottomNavigationStackProps = {};

export const BottomNavigationStack: React.FC<
  BottomNavigationStackProps
> = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.mediumAquamarine.color,
        tabBarInactiveTintColor: colors.metallicSilver.color,
        tabBarStyle: styles.tab,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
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

const styles = StyleSheet.create({
  tab: {
    borderTopWidth: 0,
    backgroundColor: colors.darkGunmetal.color,
    height: 70,
    paddingTop: 10,
    alignItems: 'center',
    elevation: 10,
    paddingHorizontal: 20,
  },
  tabLabel: {
    fontSize: 12,
    width: 65,
    marginBottom: 10,
    fontFamily: 'FiraSans-Regular',
  },
});
