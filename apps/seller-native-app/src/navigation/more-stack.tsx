import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import React from 'react';
import { MoreStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<MoreStackParamList>();
type MoreStackProps = {};

export const MoreStack: React.FC<MoreStackProps> = () => {
  return (
    <Stack.Navigator>
      <></>
    </Stack.Navigator>
  );
};
