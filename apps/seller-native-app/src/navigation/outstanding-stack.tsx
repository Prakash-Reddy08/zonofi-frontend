import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { CollectionScreen } from '../screens';
import { OutstandingStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<OutstandingStackParamList>();
type OutstandingStackProps = {};

export const OutstandingStack: React.FC<OutstandingStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.COLLECTION_SCREEN}
        component={CollectionScreen}
      />
    </Stack.Navigator>
  );
};
