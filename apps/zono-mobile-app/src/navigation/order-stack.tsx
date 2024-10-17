import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrderStackParamList } from './stack-param-list';
import React from 'react';
import { OrderDetailsEditScreen, OrderTagAssignScreen } from '../screens';
import {
  Header,
  ReorderSuccessView,
  Strings,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';

const Stack = createNativeStackNavigator<OrderStackParamList>();
type OrderStackProps = {};

export const OrderStack: React.FC<OrderStackProps> = () => {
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
