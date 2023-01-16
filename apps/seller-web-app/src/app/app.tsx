import React, { Suspense } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Dimensions, Text, Linking } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Routes } from '../navigation';
import { isWeb, envConfig, bugsnagService } from '@zonofi/seller-helpers';
import { ZonoDarkTheme } from '@zonofi/seller-styles';
// import 'react-notifications-component/dist/theme.css';
import { Provider as ReduxProvider } from 'react-redux';
import {
  getToastState,
  persistor,
  store,
  useAppSelector,
} from '@zonofi/seller-store';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-components';

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});

window.onerror = (msg, url, lineNo, columnNo, error) => {
  console.log(error);
  bugsnagService.notify({
    error,
  });
};

export default () => {
  return (
    <Suspense fallback={null}>
      <SafeAreaView
        style={{
          height: isWeb() ? '100vh' : '100%',
        }}
      >
        <style type="text/css">{fonts}</style>
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <PaperProvider theme={ZonoDarkTheme}>
              <Routes />
            </PaperProvider>
            <ToastComponent />
          </PersistGate>
        </ReduxProvider>
      </SafeAreaView>
    </Suspense>
  );
};
