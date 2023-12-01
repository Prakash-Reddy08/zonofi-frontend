import { AuthStackNavProps } from '../../navigation';
import { LoginScreenView, colors } from '@zonofi/zono-app';
import React from 'react';
import { StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
  route,
}) => {
  return (
    <LinearGradient
      colors={[colors['lightTheme'].white, colors['lightTheme'].lavenderBlue]}
      start={{ x: 0, y: 0.4 }}
      end={{ x: 0, y: 0 }}
      style={{ flex: 1 }}
    >
      <StatusBar backgroundColor={colors['lightTheme'].lavenderBlue} />
      <LoginScreenView navigation={navigation} route={route} />
    </LinearGradient>
  );
};
