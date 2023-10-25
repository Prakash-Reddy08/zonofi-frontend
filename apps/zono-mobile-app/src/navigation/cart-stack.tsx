import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartStackParamList } from './stack-param-list';
import React from 'react';
import { Header, Strings, ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  PoDetailsScreen,
  ProductDetailsScreen,
  ProductsScreen,
  SchemeDetailsScreen,
} from '../screens';

const Stack = createNativeStackNavigator<CartStackParamList>();
type CartStackProps = {};

export const CartStack: React.FC<CartStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.PRODUCTS_SCREEN}
        component={ProductsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN}
        component={ProductDetailsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.PRODUCT_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.SCHEME_DETAILS_SCREEN}
        component={SchemeDetailsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.SCHEME_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PO_DETAILS_SCREEN}
        component={PoDetailsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.CART_PO_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() &&
                  nav.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
                    screen: ZONOAPPROUTES.CART_SCREEN,
                  });
              }}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
