import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  HomeScreen,
  ChequeBookScreen,
  OrdersScreen,
  FeedsScreen,
  ClaimsScreen,
} from '../screens';
import { HomeStackParamList } from './stack-param-list';
import { Header, NotificationHeader } from '@zonofi/seller-home-stack';

const Stack = createNativeStackNavigator<HomeStackParamList>();
type HomeStackProps = {};

export const HomeStack: React.FC<HomeStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <Header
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
