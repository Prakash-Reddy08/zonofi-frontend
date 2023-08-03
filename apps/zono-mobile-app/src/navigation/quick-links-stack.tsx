import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QuickLinksStackParamList } from './stack-param-list';
import React from 'react';
import {
  ChannelsScreen,
  LedgerScreen,
  ProductsScreen,
  ZonoMoneyScreen,
} from '../screens';

const Stack = createNativeStackNavigator<QuickLinksStackParamList>();
type QuickLinkStackProps = {};

export const QuickLinksStack: React.FC<QuickLinkStackProps> = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProductsScreen" component={ProductsScreen} />
      <Stack.Screen name="LedgerScreen" component={LedgerScreen} />
      <Stack.Screen name="ChannelsScreen" component={ChannelsScreen} />
      <Stack.Screen name="ZonoMoneyScreen" component={ZonoMoneyScreen} />
    </Stack.Navigator>
  );
};
