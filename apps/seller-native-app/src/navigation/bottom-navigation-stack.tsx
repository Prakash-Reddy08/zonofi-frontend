import React from 'react';
import { BottomNavigationStackParamList } from './stack-param-list';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { HomeStack } from './home-stack';
import { CustomerStack } from './customer-stack';
import { StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { FeedsScreen } from '../screens';
import { Header } from '@zonofi/seller-home-stack';
import { Svgs } from '../assets/svgs';
import { PaymentStack } from './payment-stack';
import { SettingsStack } from './settings-stack';
import { ChannelsStack } from './channels-stack';
import notifee from '@notifee/react-native';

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
              route?.params?.screen !==
              SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN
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
          tabBarIcon: ({ focused }) =>
            focused ? <Svgs.HomeFocus /> : <Svgs.Home />,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK}
        component={CustomerStack}
        listeners={({ navigation, route }) => ({
          tabPress: () => {
            if (
              //@ts-ignore
              route?.params?.screen !==
              SELLER_NATIVE_APP_ROUTES.CUSTOMERS_SCREEN
            ) {
              navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
                screen: SELLER_NATIVE_APP_ROUTES.CUSTOMERS_SCREEN,
              });
            }
          },
        })}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.CUSTOMERS,
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? <Svgs.GroupFocus /> : <Svgs.GroupGrey />,
        }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK}
        component={PaymentStack}
        listeners={({ navigation, route }) => ({
          tabPress: () => {
            if (
              //@ts-ignore
              route?.params?.screen !== SELLER_NATIVE_APP_ROUTES.PAYMENTS_SCREEN
            ) {
              navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
                screen: SELLER_NATIVE_APP_ROUTES.PAYMENTS_SCREEN,
              });
            }
          },
        })}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.PAYMENT,
          headerShown: false,

          tabBarIcon: ({ focused }) =>
            focused ? (
              <Svgs.RupeeGreen />
            ) : (
              <Svgs.RupeeSymbol height={20} width={20} />
            ),
        }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK}
        listeners={({ navigation, route }) => ({
          tabPress: () => {
            if (
              //@ts-ignore
              route?.params?.screen !== SELLER_NATIVE_APP_ROUTES.CH
            ) {
              navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
                screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
              });
            }
          },
        })}
        component={ChannelsStack}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.CHANNELS,
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? <Svgs.ConnectivityFocus /> : <Svgs.Connectivity />,
        }}
      />
      <Tab.Screen
        name={SELLER_NATIVE_APP_ROUTES.SETTINGSSTACK}
        component={SettingsStack}
        options={{
          unmountOnBlur: true,
          tabBarLabel: Strings.SETTINGS,
          headerShown: false,
          tabBarIcon: ({ focused }) =>
            focused ? <Svgs.SettingsFocus /> : <Svgs.Settings />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabStyle: {
    borderTopWidth: 0,
    backgroundColor: colors.darkGunmetal.secondary,
    height: 60,
    paddingTop: 5,
    alignItems: 'center',
    elevation: 10,
    paddingHorizontal: 20,
  },
  tabLabelStyle: {
    fontSize: 12,
    width: 65,
    marginBottom: 5,
    ...fontConfig.default.regular,
  },
});
