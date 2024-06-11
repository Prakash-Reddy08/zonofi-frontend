import {
  AuthErrorStateRefObject,
  LoginScreenView,
  colors,
} from '@zonofi/zono-app';
import React from 'react';
import { StatusBar } from 'react-native';
import RNExitApp from 'react-native-exit-app';
import LinearGradient from 'react-native-linear-gradient';
import { AuthStackNavProps } from '../../navigation';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
  route,
}) => {
  const errorRef = React.useRef<AuthErrorStateRefObject>(null);

  React.useEffect(() => {
    const action = navigation.addListener('beforeRemove', (e) => {
      e.preventDefault();
      RNExitApp.exitApp();
    });
    return () => {
      action();
    };
  }, [navigation]);

  return (
    <LinearGradient
      colors={Object.values(colors.lightTheme.authScreenColors)}
      start={{ x: 0, y: 0.4 }}
      end={{ x: 0, y: 0 }}
      angle={25}
      style={{ flex: 1 }}
    >
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />
      <LoginScreenView
        navigation={navigation}
        route={route}
        errorRef={errorRef}
      />
    </LinearGradient>
  );
};
