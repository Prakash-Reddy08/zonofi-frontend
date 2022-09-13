import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import React from 'react';
import { PrincipalStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<PrincipalStackParamList>();
type PrincipalStackProps = {};

export const PrincipalStack: React.FC<PrincipalStackProps> = () => {
  return (
    <Stack.Navigator>
      <></>
    </Stack.Navigator>
  );
};
