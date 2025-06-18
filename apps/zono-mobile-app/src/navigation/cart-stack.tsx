import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  CartStackParamList,
  ErrorBoundary,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import React from 'react';
import {
  CartScreen,
  CartSuccessScreen,
  MediaReferenceScreen,
} from '../screens';

const Stack = createNativeStackNavigator<CartStackParamList>();
type CartStackProps = {};

export const CartStack: React.FC<CartStackProps> = () => {
  return (
    <ErrorBoundary>
      <Stack.Navigator>
        <Stack.Screen
          name={ZONOAPPROUTES.CART_SCREEN}
          component={CartScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CART_SUCCESS_SCREEN}
          component={CartSuccessScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.MEDIA_REFERENCE_SCREEN}
          component={MediaReferenceScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
