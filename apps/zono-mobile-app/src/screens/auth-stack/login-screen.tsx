import {
  AuthErrorStateRefObject,
  LoginScreenView,
  colors,
  globalStyles,
  useBackPressExitApp,
} from '@zonofi/zono-app';
import React from 'react';
import { StatusBar, View } from 'react-native';
import { AuthStackNavProps } from '@zonofi/zono-app';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = () => {
  const errorRef = React.useRef<AuthErrorStateRefObject>(null);

  // backpress to exit app
  useBackPressExitApp();

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />
      <LoginScreenView errorRef={errorRef} />
    </View>
  );
};
