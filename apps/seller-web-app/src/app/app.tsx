import React, { Suspense } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Routes } from '../navigation';
import { ZonoDarkTheme } from '@zonofi/seller-styles';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-components';
import {
  SharedDataProvider,
  isWeb,
  ThemeContextProvider,
} from '@zonofi/shared';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { bugsnagService } from '@zonofi/seller-utilities';
import { OrderCartModal } from '@zonofi/commerce-order-stack';
import { MapWrapper } from '@zonofi/seller-onboarding-stack';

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
    <SharedDataProvider>
      <Suspense fallback={null}>
        <SafeAreaView
          style={{
            height: isWeb() ? '100vh' : '100%',
          }}
        >
          <style type="text/css">{fonts}</style>
          <ReduxProvider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <ThemeContextProvider>
                <PaperProvider theme={ZonoDarkTheme}>
                  {/* <Routes />
                  <OrderCartModal /> */}
                  <MapWrapper />
                </PaperProvider>
              </ThemeContextProvider>
              <ToastComponent />
            </PersistGate>
          </ReduxProvider>
        </SafeAreaView>
      </Suspense>
    </SharedDataProvider>
  );
};
