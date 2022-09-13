import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  return (
    <TouchableOpacity>
      <Text>Login Screen</Text>
    </TouchableOpacity>
  );
};
