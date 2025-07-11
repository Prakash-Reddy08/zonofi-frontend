import {
  AuthErrorStateRefObject,
  LoginScreenView,
  ScreenWrapper,
  colors,
  useBackPressExitApp,
} from '@zonofi/zono-app';
import React from 'react';
import { AuthStackNavProps } from '@zonofi/zono-app';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = () => {
  const errorRef = React.useRef<AuthErrorStateRefObject>(null);

  // backpress to exit app
  useBackPressExitApp();

  return (
    <ScreenWrapper backgroundColor={colors['lightTheme'].white}>
      <LoginScreenView errorRef={errorRef} />
    </ScreenWrapper>
  );
};
