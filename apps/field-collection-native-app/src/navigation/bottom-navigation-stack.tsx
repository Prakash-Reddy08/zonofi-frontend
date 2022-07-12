import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '@zonofi/field-collection-design-system';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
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
import { fontConfig } from '@zonofi/design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { RouteHeader } from '@zonofi/field-collection-collection-stack';
import { StyleSheet } from 'react-native';
import { Header } from '@zonofi/field-collection-home-stack';
import { Header as CollectionHeader } from '@zonofi/field-collection-collection-stack';
import {
  getSelectedCustomerGroup,
  getSelectedCustomerInfo,
  getTeamMember,
  store,
} from '@zonofi/store';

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
          tabBarLabel: Strings.HOME,
          header: ({ navigation }) => (
            <Header
              user={teamMember?.name}
              navigation={navigation}
              onPress={() => {
                navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
                  screen: FIELD_COLLECTION_ROUTES.ROUTES_SCREEN,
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
              return (
                <CollectionHeader
                  header={Strings.COLLECT}
                  subHeader={customerGroup.customerGroupName}
                  navigation={navigation}
                  iconType={'antdesign'}
                  iconName={'search1'}
                  isChange={true}
                  onBackPress={() => {
                    navigation.navigate(
                      FIELD_COLLECTION_ROUTES.BOTTOM_NAVIGATION_STACK,
                      {
                        screen: FIELD_COLLECTION_ROUTES.HOME_SCREEN,
                      }
                    );
                  }}
                  changeOnPress={() => {
                    navigation.navigate(
                      FIELD_COLLECTION_ROUTES.COLLECTIONSTACK,
                      {
                        screen: FIELD_COLLECTION_ROUTES.ROUTES_SCREEN,
                      }
                    );
                  }}
                />
              );
            },
          }}
        />
      ) : (
        <Tab.Screen
          name={FIELD_COLLECTION_ROUTES.ROUTES_SCREEN}
          component={RoutesScreen}
          options={{
            header: ({ navigation }) => <RouteHeader />,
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
