import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/helpers';
import React from 'react';
import { ZonoMoneyStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<ZonoMoneyStackParamList>();
type ZonoMoneyStackProps = {};

export const ZonoMoneyStack: React.FC<ZonoMoneyStackProps> = () => {
  return (
    <Stack.Navigator>
      <></>
    </Stack.Navigator>
  );
};
