import React from 'react';
import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import { TouchableOpacity, Text } from 'react-native';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  return (
    <TouchableOpacity>
      <Text>Login Screen</Text>
    </TouchableOpacity>
  );
};
