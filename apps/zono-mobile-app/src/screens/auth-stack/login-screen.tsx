import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { AuthStackNavProps } from '../../navigation';
import {
  AuthErrorStateRefObject,
  LoginErrorModal,
  LoginScreenView,
  colors,
} from '@zonofi/zono-app';
import React from 'react';
import { StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import RNExitApp from 'react-native-exit-app';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
  route,
}) => {
  const errorRef = React.useRef<AuthErrorStateRefObject>(null);
  const modalRef = React.useRef<BottomSheetModal>(null);

  const showErrorModal = () => modalRef?.current?.present();

  const hideErrorModal = () => {
    errorRef?.current?.onDismissError();
    modalRef?.current?.close();
  };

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
        backgroundColor={colors['lightTheme'].headerSecondary}
        barStyle="dark-content"
      />
      <LoginScreenView
        navigation={navigation}
        route={route}
        errorRef={errorRef}
        showErrorModal={showErrorModal}
      />
      <LoginErrorModal ref={modalRef} onClose={hideErrorModal} />
    </LinearGradient>
  );
};
