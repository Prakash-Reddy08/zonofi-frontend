import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QuickLinksStackParamList } from './stack-param-list';
import React from 'react';
import {
  ChannelsScreen,
  LedgerScreen,
  ProductsScreen,
  ZonoMoneyScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<QuickLinksStackParamList>();
type QuickLinkStackProps = {};

export const QuickLinksStack: React.FC<QuickLinkStackProps> = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={ZONOAPPROUTES.PRODUCTS_SCREEN}
        component={ProductsScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.LEDGER_SCREEN}
        component={LedgerScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CHANNELS_SCREEN}
        component={ChannelsScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
      />
    </Stack.Navigator>
  );
};
