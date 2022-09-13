import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const PrincipalScreen: React.FC<
  HomeStackNavProps<'PrincipalScreen'>
> = ({ navigation }) => {
  return (
    <TouchableOpacity>
      <Text>Principal Screen</Text>
    </TouchableOpacity>
  );
};
