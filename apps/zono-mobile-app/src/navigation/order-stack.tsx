import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ErrorBoundary, OrderStackParamList } from '@zonofi/zono-app';
import React from 'react';
import {
  CreateOrderFromThreadScreen,
  OrderDetailsEditScreen,
  OrderTagAssignScreen,
  ReorderSuccessScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<OrderStackParamList>();

export const OrderStack: React.FC = () => {
  return (
    <ErrorBoundary>
      <Stack.Navigator>
        <Stack.Screen
          name={ZONOAPPROUTES.ORDER_DETAILS_SCREEN}
          component={OrderDetailsEditScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.REORDER_SUCCESS_SCREEN}
          component={ReorderSuccessScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ORDER_TAG_ASSIGN_SCREEN}
          component={OrderTagAssignScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CREATE_ORDER_FROM_THREAD_SCREEN}
          component={CreateOrderFromThreadScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
