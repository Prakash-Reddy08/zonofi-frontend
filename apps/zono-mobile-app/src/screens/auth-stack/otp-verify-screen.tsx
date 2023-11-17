import { AuthStackNavProps } from '../../navigation';
import { OtpScreenView } from '@zonofi/zono-app';
import React from 'react';

export const OtpVerifyScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  return <OtpScreenView navigation={navigation} route={route} />;
};
