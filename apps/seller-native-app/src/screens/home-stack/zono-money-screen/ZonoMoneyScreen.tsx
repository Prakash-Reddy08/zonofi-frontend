import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const ZonoMoneyScreen: React.FC<
  HomeStackNavProps<'ZonoMoneyScreen'>
> = ({ navigation }) => {
  return (
    <TouchableOpacity>
      <Text>ZonoMoney Screen</Text>
    </TouchableOpacity>
  );
};
