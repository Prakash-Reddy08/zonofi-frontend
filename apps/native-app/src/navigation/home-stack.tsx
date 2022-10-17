import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeStackParamList } from './stack-param-list';
import { HomeScreen, RewardScreen, VendorScreen } from '../screens';
import { Strings } from '@zonofi/zono-money-helpers';
import HomeIconUnFocused from '../assets/svgs/home_icon_unfocused.svg';
import HomeIconFocused from '../assets/svgs/home_icon_focused.svg';
import BillsIconFocused from '../assets/svgs/bills_icon_focused.svg';
import BillsIconUnFocused from '../assets/svgs/bills_icon_unfocused.svg';
import RewardsIconFocused from '../assets/svgs/rewards_focused.svg';
import RewardsIconUnFocused from '../assets/svgs/rewards_unfocused.svg';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { StyleSheet, View } from 'react-native';
import { colors } from '@zonofi/zono-money-design-system';
import { ProfileHeader } from '@zonofi/zono-money-profile-stack';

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
          paddingTop: 3.5,
        },
        header: ({ navigation }) => <ProfileHeader navigation={navigation} />,
      }}
    >
      <Tab.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          tabBarLabel: Strings.HOME,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <React.Fragment>
                <View style={styles.focusBar} />
                <HomeIconFocused />
              </React.Fragment>
            ) : (
              <HomeIconUnFocused />
            ),
          header: ({ navigation }) => (
            <ProfileHeader navigation={navigation} homeScreen={true} />
          ),
        }}
      />
      <Tab.Screen
        name="VendorScreen"
        component={VendorScreen}
        options={{
          tabBarLabel: Strings.VENDORS,
          unmountOnBlur: true,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <React.Fragment>
                <View style={styles.focusBar} />
                <BillsIconFocused />
              </React.Fragment>
            ) : (
              <BillsIconUnFocused />
            ),
          tabBarBadge: '',
          tabBarBadgeStyle: styles.badgeStyle,
        }}
      />
      <Tab.Screen
        name="RewardScreen"
        component={RewardScreen}
        options={{
          tabBarLabel: Strings.REWARDS,
          tabBarIcon: ({ focused }) =>
            focused ? (
              <React.Fragment>
                <View style={styles.focusBar} />
                <RewardsIconFocused />
              </React.Fragment>
            ) : (
              <RewardsIconUnFocused />
            ),
          tabBarBadge: '',
          tabBarBadgeStyle: styles.badgeStyle,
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
  badgeStyle: {
    top: -8,
    left: 8,
    backgroundColor: colors.zonoRed.color3,
    height: 8,
    minWidth: 5,
  },
  focusBar: {
    backgroundColor: '#3FFF97',
    height: 2,
    width: 35,
    top: -10,
  },
});
