import React from 'react';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { FeedsScreen, PrincipalScreen, ZonoMoneyScreen } from '../screens';
import { HomeStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createSideBarNavigator } from './sidebar-navigator';
import Icon from 'react-native-easy-icon';

// const Stack = createNativeStackNavigator<HomeStackParamList>();
const Stack = createSideBarNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator
      sideBarItemStyle={{
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        marginHorizontal: 14,
        paddingVertical: 15,
        paddingHorizontal: 2,
        borderRadius: 10,
      }}
      sideBarStyle={{ backgroundColor: '#202129' }}
      sideBarActiveTintColor="#64E6BA"
      sideBarInactiveBackgroundColor="#31323B"
      sideBarActiveBackgroundColor="#020203"
      sideBarInactiveTintColor="#FFFFFF"
    >
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN}
        component={PrincipalScreen}
        options={{
          title: 'Principal',
          sideBarLabelStyle: { textAlign: 'center', fontSize: 12 },
          sideBarIcon: ({ color, focused }) => (
            <Icon
              name="piechart"
              type="antdesign"
              size={25}
              color={focused ? '#64E6BA' : '#FFFFFF'}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.FEEDS_SCREEN}
        component={FeedsScreen}
        options={{
          title: 'Feeds',
          sideBarLabelStyle: { textAlign: 'center', fontSize: 12 },
          sideBarIcon: ({ color, focused }) => (
            <Icon
              name="notifications"
              type="ionicon"
              size={25}
              color={focused ? '#64E6BA' : '#FFFFFF'}
            />
          ),
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
        options={{
          title: 'Zono Money',
          sideBarIcon: ({ color, focused }) => (
            <Icon
              name="bar-graph"
              type="entypo"
              size={25}
              color={focused ? '#64E6BA' : '#FFFFFF'}
            />
          ),
          sideBarLabelStyle: { textAlign: 'center', fontSize: 12 },
        }}
      />
    </Stack.Navigator>
  );
};
