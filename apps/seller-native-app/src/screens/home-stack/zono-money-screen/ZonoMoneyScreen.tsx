import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const ZonoMoneyScreen: React.FC<
  HomeStackNavProps<'ZonoMoneyScreen'>
> = ({ navigation }) => {
  return (
    <View style={{ flex: 1, backgroundColor: 'yellow' }}>
      <TouchableOpacity>
        <Text>ZonoMoney Screen</Text>
      </TouchableOpacity>
    </View>
  );
};
