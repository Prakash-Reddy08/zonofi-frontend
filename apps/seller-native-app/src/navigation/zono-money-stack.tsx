import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import { PrincipalScreen } from '../screens';
import { ZonoMoneyStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<ZonoMoneyStackParamList>();
type ZonoMoneyStackProps = {};

export const ZonoMoneyStack: React.FC<ZonoMoneyStackProps> = () => {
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
