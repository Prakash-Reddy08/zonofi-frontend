import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomNavigationSalesRepStackParamList } from './stack-param-list';
import {
  AccountScreen,
  CartScreen,
  DayBookScreen,
  HomeScreen,
  MoreOptionsScreen,
  OrdersScreen,
  ProductsScreen,
  ReturnsScreen,
  CustomersScreen,
  SalesRepHomeScreen,
} from '../screens';
import {
  SVGS,
  Strings,
  TabBar,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { StyleSheet } from 'react-native';
import {
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';

const Tab = createBottomTabNavigator<BottomNavigationSalesRepStackParamList>();
type TabProps = {};

export const BottomNavigationSalesRepStack: React.FC<TabProps> = () => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  return (
    <Tab.Navigator
      tabBar={(props) => <TabBar bottomTabBarProps={props} />}
      screenOptions={{
        tabBarActiveTintColor: colors['lightTheme'].primary,
        tabBarInactiveTintColor: colors['lightTheme'].davysGrey,
        tabBarStyle: [
          globalStyles.pT5,
          styles.tabBarStyle,
          {
            backgroundColor: colors['lightTheme'].primary,
          },
        ],
        tabBarLabelStyle: [globalStyles.poppinBold10, globalStyles.mB5],
      }}
    >
      <Tab.Screen
        name={ZONOAPPROUTES.SALES_REP_HOME_SCREEN}
        component={SalesRepHomeScreen}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
        options={{
          tabBarLabel: Strings.HOME,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.CUSTOMERS_SCREEN}
        component={CustomersScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.CUSTOMERS,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.DAYBOOK_SCREEN}
        component={DayBookScreen}
        initialParams={{ bottomInsets: bottomInsets }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.DAYBOOK,
        }}
      />
      <Tab.Screen
        name={ZONOAPPROUTES.ACCOUNT_SCREEN}
        component={AccountScreen}
        initialParams={{
          bottomInsets: bottomInsets,
        }}
        options={{
          headerShown: false,
          tabBarLabel: Strings.ACCOUNT,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    borderTopWidth: 0,
    height: 60,
    alignItems: 'center',
    elevation: 10,
  },
});
