import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  ClaimsScreen,
  HomeScreen,
  ChequeBookScreen,
  OrdersScreen,
  LedgerScreen,
  FeedsScreen,
} from '../screens';
import { HomeStackParamList } from './stack-param-list';
import {
  Header,
  NotificationHeader,
  LedgerHeader,
  SideDrawer,
} from '@zonofi/seller-home-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/shared';

// const Stack = createNativeStackNavigator<HomeStackParamList>();
const Stack = createDrawerNavigator<HomeStackParamList>();

type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        drawerLabelStyle: styles.drawerLabelStyle,
        drawerItemStyle: styles.drawerItemStyle,
        drawerActiveBackgroundColor: colors.zonoWhite.opacity10,
      }}
      drawerContent={(props) => <SideDrawer {...props} />}
    >
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <Header
                openDrawer={() => {
                  navigation.openDrawer();
                }}
                navigate={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.FEEDS_SCREEN)
                }
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHEQUEBOOK_SCREEN}
        component={ChequeBookScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CLAIMS_SCREEN}
        component={ClaimsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.LEDGER_SCREEN}
        component={LedgerScreen}
        options={{
          header: ({ route, navigation }) => {
            return (
              <LedgerHeader
                //@ts-ignore
                name={route.params?.partyName}
                //@ts-ignore
                id={route.params?.partyWorkspaceId}
                goBack={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOME_SCREEN)
                }
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.FEEDS_SCREEN}
        component={FeedsScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <NotificationHeader
                goBack={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOME_SCREEN)
                }
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerLabelStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 16,
  },
  drawerItemStyle: {
    marginVertical: 10,
  },
});
