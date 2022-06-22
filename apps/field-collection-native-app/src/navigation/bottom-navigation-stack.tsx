import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '@zonofi/field-collection-design-system';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  CollectionScreen,
  DayBookScreen,
  HomeScreen,
  LoginScreen,
  OtpScreen,
  SettingsScreen,
} from '../screens';
import {
  AuthStackParamList,
  BottomNavigationStackParamList,
} from './stack-param-list';
import Icon from 'react-native-easy-icon';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Header } from '@zonofi/field-collection-home-stack';
import { HeaderCollect } from '@zonofi/field-collection-collection-stack';
import { HomeStack } from './home-stack';
import { CollectionStack } from './collection-stack';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type BottomNavigationStackProps = {};

export const BottomNavigationStack: React.FC<
  BottomNavigationStackProps
> = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: 'rgba(17, 19, 25, 1)',
          height: hp(17),
          paddingHorizontal: 23,
        },

        tabBarLabelStyle: {
          ...fontConfig.default.circularStdBold,
          fontSize: 13,
        },
        tabBarActiveTintColor: colors.white.color,
        tabBarInactiveTintColor: colors.slateGrey.color,
        tabBarActiveBackgroundColor: colors.arsenic.color,
        tabBarInactiveBackgroundColor: colors.darkTintedGrey.color,
        tabBarItemStyle: {
          borderRadius: 6,
          height: hp(12),
          width: wp(5),
          paddingVertical: hp(2),
        },
      }}
    >
      <Tab.Screen
        name={FIELD_COLLECTION_ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          header: ({ navigation }) => (
            <Header user="Mahesh" navigation={navigation} />
          ),
          tabBarLabel: Strings.HOME,
          tabBarIcon: ({ focused }) => (
            <Icon
              name="home"
              type="antdesign"
              color={focused ? colors.white.color : colors.slateGrey.color}
              size={25}
            />
          ),
        }}
      />
      <Tab.Screen
        name={FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN}
        component={CollectionScreen}
        options={{
          header: ({ navigation }) => (
            <HeaderCollect
              user="Mahesh"
              navigation={navigation}
              address="Banjara Hills Road No.11"
            />
          ),
          tabBarLabel: Strings.COLLECT,
          tabBarIcon: ({ focused }) => (
            <Icon
              name="coins"
              type="font-awesome5"
              color={focused ? colors.white.color : colors.slateGrey.color}
              size={25}
            />
          ),
        }}
      />
      <Tab.Screen
        name={FIELD_COLLECTION_ROUTES.DAY_BOOK_SCREEN}
        component={DayBookScreen}
        options={{
          tabBarLabel: Strings.DAYBOOK,
          tabBarIcon: ({ focused }) => (
            <Icon
              name="notebook"
              type="simple-line-icon"
              color={focused ? colors.white.color : colors.slateGrey.color}
              size={25}
            />
          ),
        }}
      />
      <Tab.Screen
        name={FIELD_COLLECTION_ROUTES.SETTINGS_SCREEN}
        component={SettingsScreen}
        options={{
          tabBarLabel: Strings.SETTINGS,
          tabBarIcon: ({ focused }) => (
            <Icon
              name="settings"
              type="feather"
              color={focused ? colors.white.color : colors.slateGrey.color}
              size={25}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
