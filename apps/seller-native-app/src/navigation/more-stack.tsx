import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { PrincipalScreen } from '../screens';
import { MoreStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<MoreStackParamList>();
type MoreStackProps = {};

export const MoreStack: React.FC<MoreStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN}
        component={PrincipalScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
