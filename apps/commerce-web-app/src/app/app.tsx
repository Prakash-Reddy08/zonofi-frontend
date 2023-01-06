import React from 'react';
import { Provider } from 'react-redux';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';

import { Button, SafeAreaView } from 'react-native';

export const App = () => {
  return (
    <SafeAreaView style={{ height: '100vh' }}>
      <style type="text/css">{fonts}</style>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppNavigator />
        </PersistGate>
      </Provider>
    </SafeAreaView>
  );
};
