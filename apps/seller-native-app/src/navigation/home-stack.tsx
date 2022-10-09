import React from 'react';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { FeedsScreen, PrincipalScreen, ZonoMoneyScreen } from '../screens';
import { HomeStackParamList } from './stack-param-list';
import { createSideBarNavigator } from 'react-native-sidebar-navigator';
import Icon from 'react-native-easy-icon';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import { StyleSheet } from 'react-native';

const Stack = createSideBarNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator
      sideBarItemStyle={styles.itemStyle}
      sideBarStyle={styles.barStyle}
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
          sideBarLabelStyle: styles.labelStyle,
          sideBarIcon: ({ focused }) => (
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
        name={SELLER_NATIVE_APP_ROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
        options={{
          title: 'Zono Money',
          sideBarIcon: ({ focused }) => (
            <Icon
              name="bar-graph"
              type="entypo"
              size={25}
              color={focused ? '#64E6BA' : '#FFFFFF'}
            />
          ),
          sideBarLabelStyle: styles.labelStyle,
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  itemStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    marginHorizontal: 5,
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  barStyle: {
    backgroundColor: '#202129',
    paddingTop: heightPercentageToDP(2.5),
  },
  labelStyle: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
  },
});
