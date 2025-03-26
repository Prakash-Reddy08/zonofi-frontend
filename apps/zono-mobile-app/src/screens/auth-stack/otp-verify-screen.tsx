import {
  AuthStackNavProps,
  ScreenWrapper,
  OtpScreenView,
} from '@zonofi/zono-app';
import React from 'react';

export const OtpVerifyScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = () => {
  return (
    <ScreenWrapper>
      <OtpScreenView />
    </ScreenWrapper>
  );
};
