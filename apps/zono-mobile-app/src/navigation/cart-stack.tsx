import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartStackParamList } from './stack-param-list';
import React from 'react';
import { ProductDetailsScreen, ProductsScreen } from '../screens';
import { Header, Strings, ZONOAPPROUTES } from '@zonofi/zono-app';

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
    </Stack.Navigator>
  );
};
