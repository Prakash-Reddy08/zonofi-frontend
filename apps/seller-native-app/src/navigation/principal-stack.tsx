import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import { Header } from '@zonofi/seller-home-stack';
import React from 'react';
import { PrincipalScreen } from '../screens';
import { PrincipalStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<PrincipalStackParamList>();
type PrincipalStackProps = {};

export const PrincipalStack: React.FC<PrincipalStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN}
        component={PrincipalScreen}
        options={{ header: () => <Header name={'Mahesh Trading'} /> }}
      />
    </Stack.Navigator>
  );
};
