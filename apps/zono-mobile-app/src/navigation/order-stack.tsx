import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrderStackParamList } from '@zonofi/zono-app';
import React from 'react';
import { OrderDetailsEditScreen, OrderTagAssignScreen } from '../screens';
import { ReorderSuccessView, ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<OrderStackParamList>();

export const OrderStack: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.ORDER_DETAILS_SCREEN}
        component={OrderDetailsEditScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.REORDER_SUCCESS_SCREEN}
        component={ReorderSuccessView}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ORDER_TAG_ASSIGN_SCREEN}
        component={OrderTagAssignScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
