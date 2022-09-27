import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Header } from '@zonofi/zono-money-design-system';
import React from 'react';
import { AddBankDetailsScreen, CashbackSuccessScreen } from '../screens';
import { BankAccountLinkageStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<BankAccountLinkageStackParamList>();
type BankAccountLinkageStackProps = {};

export const BankAccountLinkageStack: React.FC<
  BankAccountLinkageStackProps
> = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ navigation }) => <Header navigation={navigation} />,
      }}
    >
      <Stack.Screen
        name={'AddBankDetailsScreen'}
        component={AddBankDetailsScreen}
      />
      <Stack.Screen
        name={'CashbackSuccessScreen'}
        component={CashbackSuccessScreen}
      />
    </Stack.Navigator>
  );
};
