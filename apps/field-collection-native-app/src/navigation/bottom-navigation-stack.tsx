import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '@zonofi/field-collection-design-system';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  CollectionScreen,
  DayBookScreen,
  HomeScreen,
  RoutesScreen,
  SettingsScreen,
} from '../screens';
import { BottomNavigationStackParamList } from './stack-param-list';
import Icon from 'react-native-easy-icon';
import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  CollectionHeader,
  RouteHeader,
} from '@zonofi/field-collection-collection-stack';
import { StyleSheet } from 'react-native';
import { Header } from '@zonofi/field-collection-home-stack';
import {
  getSelectedCustomerGroup,
  getTeamMember,
  store,
} from '@zonofi/zono-money-store';
import { DayBookStack } from './daybook-stack';
import { SettingsHeader } from '@zonofi/field-collection-settings-stack';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type BottomNavigationStackProps = {};

export const BottomNavigationStack: React.FC<
  BottomNavigationStackProps
> = () => {
  const customerGroup = getSelectedCustomerGroup(store.getState());
  const teamMember = getTeamMember(store.getState());
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.tabBarStyle,
        tabBarItemStyle: styles.tabBarItemStyle,
        tabBarLabelStyle: styles.tabBarLabelStyle,
        tabBarActiveTintColor: colors.white.color,
        tabBarInactiveTintColor: colors.slateGrey.color,
        tabBarActiveBackgroundColor: colors.arsenic.color,
        tabBarInactiveBackgroundColor: colors.darkTintedGrey.color,
      }}
    >
      <Tab.Screen
        name={FIELD_COLLECTION_ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.HOME,
          header: ({ navigation }) => (
            <Header
              user={teamMember?.name}
              navigation={navigation}
              onPress={() => {
                navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
                  screen: FIELD_COLLECTION_ROUTES.ROUTES_SCREEN,
                  params: {
                    screen: 'home',
                  },
                });
              }}
            />
          ),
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
      {customerGroup?.customerGroupId ? (
        <Tab.Screen
          name={FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN}
          component={CollectionScreen}
          options={{
            unmountOnBlur: true,
            tabBarLabel: Strings.COLLECT,
            tabBarIcon: ({ focused }) => (
              <Icon
                name="coins"
                type="font-awesome5"
                color={focused ? colors.white.color : colors.slateGrey.color}
                size={25}
              />
            ),
            header: ({ navigation }) => {
              return <CollectionHeader navigation={navigation} />;
            },
          }}
        />
      ) : (
        <Tab.Screen
          name={FIELD_COLLECTION_ROUTES.ROUTES_SCREEN}
          component={RoutesScreen}
          options={{
            unmountOnBlur: true,
            header: ({ navigation }) => {
              return <RouteHeader navigation={navigation} />;
            },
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
      )}
      <Tab.Screen
        name={FIELD_COLLECTION_ROUTES.DAYBOOKSTACK}
        component={DayBookStack}
        options={{
          tabBarLabel: Strings.DAYBOOK,
          headerShown: false,
          unmountOnBlur: true,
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
          header: ({ navigation }) => {
            return (
              <SettingsHeader
                navigation={navigation}
                isIcon={true}
                iconType={'entypo'}
                iconName={'share'}
                header={Strings.PROFILE}
              />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: 'rgba(17, 19, 25, 1)',
    height: hp(12),
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'solid',
    borderTopWidth: 1,
    borderTopColor: 'rgba(17, 19, 25, 1)',
  },
  tabBarLabelStyle: {
    ...fontConfig.default.circularStdBold,
    fontSize: 13,
  },
  tabBarItemStyle: {
    borderRadius: 6,
    height: hp(10),
    maxWidth: wp(19),
    paddingVertical: hp(1.5),
    marginHorizontal: wp(2),
    marginVertical: hp(1),
  },
});
