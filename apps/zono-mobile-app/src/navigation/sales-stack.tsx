import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ErrorBoundary, SalesStackParamList } from '@zonofi/zono-app';
import React from 'react';
import {
  CheckinScreen,
  ProductStockScreen,
  ProductStockListScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<SalesStackParamList>();

export const SalesStack: React.FC = () => {
  return (
    <ErrorBoundary>
      <Stack.Navigator
        screenOptions={{ headerShown: false, gestureEnabled: false }}
      >
        <Stack.Screen
          name={ZONOAPPROUTES.PRODUCT_STOCK_SCREEN}
          component={ProductStockScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CHECKIN_SCREEN}
          component={CheckinScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PRODUCT_STOCK_LIST_SCREEN}
          component={ProductStockListScreen}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
