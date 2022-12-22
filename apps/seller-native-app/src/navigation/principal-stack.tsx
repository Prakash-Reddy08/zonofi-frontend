import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  ChequeBookScreen,
  ClaimsScreen,
  LedgerScreen,
  OrdersScreen,
} from '../screens';
import { PrincipalStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LedgerHeader } from '@zonofi/seller-home-stack';

const Stack = createNativeStackNavigator<PrincipalStackParamList>();

type PrincipalStackProps = {};

export const PrincipalStack: React.FC<PrincipalStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.CHEQUEBOOK_SCREEN}
        component={ChequeBookScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.LEDGER_SCREEN}
        component={LedgerScreen}
        options={{
          header: ({ route, navigation }) => {
            return (
              <LedgerHeader
                //@ts-ignore
                name={route.params?.partyName}
                //@ts-ignore
                id={route.params?.partyWorkspaceId}
                goBack={() =>
                  navigation.navigate(SELLER_NATIVE_APP_ROUTES.HOME_SCREEN)
                }
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
