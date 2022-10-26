import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const ChequeBookScreen: React.FC<HomeStackNavProps<'OrdersScreen'>> = ({
  navigation,
}) => {
  return (
    <TouchableOpacity>
      <Text>ChequeBook Screen</Text>
    </TouchableOpacity>
  );
};
