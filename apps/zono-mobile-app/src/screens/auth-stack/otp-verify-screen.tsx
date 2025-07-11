import {
  AuthStackNavProps,
  ScreenWrapper,
  OtpScreenView,
  colors,
} from '@zonofi/zono-app';
import React from 'react';

export const OtpVerifyScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = () => {
  return (
    <ScreenWrapper backgroundColor={colors['lightTheme'].white}>
      <OtpScreenView />
    </ScreenWrapper>
  );
};
