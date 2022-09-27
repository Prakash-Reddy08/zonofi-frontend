import { BankAccountLinkageStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ROUTES } from '@zonofi/zono-money-helpers';

export const CashbackSuccessScreen: React.FC<
  BankAccountLinkageStackNavProps<'CashbackSuccessScreen'>
> = ({ navigation }) => {
  return (
    <View
      style={{
        flex: 1,
        height: 100,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TouchableOpacity onPress={() => {}}>
        <Text>CashbackSuccessScreenn</Text>
      </TouchableOpacity>
    </View>
  );
};
