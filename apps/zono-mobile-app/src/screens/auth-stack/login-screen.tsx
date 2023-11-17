import { AuthStackNavProps } from '../../navigation';
import { LoginScreenView } from '@zonofi/zono-app';
import React from 'react';
import _ from 'lodash';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
  route,
}) => {
  return <LoginScreenView navigation={navigation} route={route} />;
};
