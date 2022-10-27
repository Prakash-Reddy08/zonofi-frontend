import React from 'react';
import { BottomNavigationStackParamList } from './stack-param-list';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { HomeStack } from './home-stack';
import { ChannelsStack } from './channels-stack';
import { CustomerStack } from './customer-stack';
import { StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { ICONS } from '@zonofi/zono-money-design-system';
import Icon from 'react-native-easy-icon';
import { FeedsScreen } from '../screens';
import { Header } from '@zonofi/seller-home-stack';

const Tab = createBottomTabNavigator<BottomNavigationStackParamList>();
type BottomNavigationStackProps = {};

export const BottomNavigationStack: React.FC<
  BottomNavigationStackProps
> = () => {
  const focusedStateWiseColors = (focused: boolean) => {
    return focused
      ? colors.mediumAquamarine.color
      : colors.metallicSilver.color;
  };
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.mediumAquamarine.color,
        tabBarInactiveTintColor: colors.metallicSilver.color,
        tabBarStyle: styles.tabStyle,
        tabBarLabelStyle: styles.tabLabelStyle,
      }}
    >
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOMESTACK}
        component={HomeStack}
        listeners={({ navigation, route }) => ({
          tabPress: () => {
            if (
              //@ts-ignore
              route.params.screen !== SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN
            ) {
              navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOMESTACK, {
                screen: SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN,
              });
            }
          },
        })}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.HOME,
          tabBarIcon: ({ focused }) => (
            <ICONS.Home color={focusedStateWiseColors(focused)} />
          ),
          header: () => {
            return <Header />;
          },
        }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK}
        component={CustomerStack}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.CUSTOMERS,
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon
              name="group"
              type="font-awesome"
              size={25}
              color={focusedStateWiseColors(focused)}
            />
          ),
        }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK}
        component={ChannelsStack}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.CHANNELS,
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <ICONS.Channels color={focusedStateWiseColors(focused)} />
          ),
        }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.MORESTACK}
        component={FeedsScreen}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.MORE,
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon
              name="th-large"
              type="font-awesome"
              size={25}
              color={focusedStateWiseColors(focused)}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabStyle: {
    borderTopWidth: 0,
    backgroundColor: colors.darkGunmetal.secondary,
    height: 70,
    paddingTop: 10,
    alignItems: 'center',
    elevation: 10,
    paddingHorizontal: 20,
  },
  tabLabelStyle: {
    fontSize: 12,
    width: 65,
    marginBottom: 10,
    ...fontConfig.default.regular,
  },
});
