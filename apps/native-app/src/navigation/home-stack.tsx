import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeStackParamList } from './stack-param-list';
import { HomeScreen, RewardScreen, VendorScreen } from '../screens';
import { Strings } from '@zonofi/helpers';
import HomeIconUnFocused from '../assets/svgs/home_icon_unfocused.svg';
import HomeIconFocused from '../assets/svgs/home_icon_focused.svg';
import BillsIconFocused from '../assets/svgs/bills_icon_focused.svg';
import BillsIconUnFocused from '../assets/svgs/bills_icon_unfocused.svg';
import RewardsIconFocused from '../assets/svgs/rewards_focused.svg';
import RewardsIconUnFocused from '../assets/svgs/rewards_unfocused.svg';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { StyleSheet } from 'react-native';
import { colors } from '@zonofi/design-system';

const Tab = createBottomTabNavigator<HomeStackParamList>();

export const HomeStack: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.tabBarStyle,
        tabBarActiveTintColor: colors.zonoWhite.color,
        tabBarInactiveTintColor: '#898a8d',
        tabBarLabelStyle: {
          fontSize: 13,
          lineHeight: 16,
        },
      }}
    >
      <Tab.Screen
        name="HomeScreen"
        component={RewardScreen}
        options={{
          tabBarLabel: Strings.HOME,
          tabBarIcon: ({ focused }) =>
            focused ? <HomeIconFocused /> : <HomeIconUnFocused />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="VendorScreen"
        component={HomeScreen}
        options={{
          tabBarLabel: Strings.VENDORS,
          tabBarIcon: ({ focused }) =>
            focused ? <BillsIconFocused /> : <BillsIconUnFocused />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="RewardScreen"
        component={RewardScreen}
        options={{
          tabBarLabel: Strings.REWARDS,
          tabBarIcon: ({ focused }) =>
            focused ? <RewardsIconFocused /> : <RewardsIconUnFocused />,
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: colors.darkTintedGreyishBlackTabColor.color,
    borderRadius: 10,
    marginHorizontal: hp(3),
    marginBottom: hp(2),
    position: 'absolute',
    paddingTop: hp(2),
    paddingBottom: hp(2),
    borderTopWidth: 0,
    height: hp(8),
  },
});
