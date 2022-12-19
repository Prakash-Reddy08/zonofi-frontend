import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { View, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Routes } from '../navigation';
import { isWeb, envConfig, bugsnagService } from '@zonofi/seller-helpers';
import { ZonoDarkTheme } from '@zonofi/seller-styles';
// import 'react-notifications-component/dist/theme.css';
import { Provider as ReduxProvider, ReactReduxContextValue } from 'react-redux';
import {
  getToastState,
  persistor,
  store,
  useAppSelector,
} from '@zonofi/seller-store';
import {
  store as rtkStore,
  persistor as rtkPersistor,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-components';
import { getConfigValue, rtkStoreContext } from '@zonofi/shared';
import { PubNubProvider } from 'pubnub-react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import Pubnub from 'pubnub';
import _ from 'lodash';

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});
// console.log('env check', envConfig.getConfigValue('ENV'));

window.onerror = (msg, url, lineNo, columnNo, error) => {
  console.log(error);
  bugsnagService.notify({
    error,
  });
};

const pubNubClient = new Pubnub({
  publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
  subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  uuid: _.uniqueId(),
});

export default () => {
  console.log(rtkStore.getState(), 'POPI');
  return (
    <SafeAreaView
      style={{
        height: isWeb() ? '100vh' : '100%',
      }}
    >
      <style type="text/css">{fonts}</style>
      <ReduxProvider store={rtkStore} context={rtkStoreContext}>
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={rtkPersistor}>
            <PersistGate loading={null} persistor={persistor}>
              <PaperProvider theme={ZonoDarkTheme}>
                <PubNubProvider client={pubNubClient}>
                  <BottomSheetModalProvider>
                    <Routes />
                  </BottomSheetModalProvider>
                </PubNubProvider>
              </PaperProvider>
              <ToastComponent />
            </PersistGate>
          </PersistGate>
        </ReduxProvider>
      </ReduxProvider>
    </SafeAreaView>
  );
};
