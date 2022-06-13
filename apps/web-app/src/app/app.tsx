import React from 'react';
import { Provider } from 'react-redux';
import { persistor, store } from '@zonofi/store';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';
import { AppNavigator } from '../navigation';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { ToastComponent } from '@zonofi/design-system';
import { ErrorVariants } from '@zonofi/helpers';
import { Button } from 'react-native';

export function App() {
  const pubNubClient = new PubNub({
    //TODO: Need to take from config
    publishKey: 'pub-c-adcaf030-d82b-4c08-aeed-533ad31f2eb6',
    subscribeKey: 'sub-c-d5bdba18-b415-11ec-8a86-d29fac035801',
    uuid: PubNub.generateUUID(),
  });
  return (
    <>
      <style type="text/css">{fonts}</style>
      <Provider store={store}>
        <PubNubProvider client={pubNubClient}>
          <PersistGate loading={null} persistor={persistor}>
            <AppNavigator />
          </PersistGate>
        </PubNubProvider>
        <ToastComponent/>
      </Provider>
    </>
  );
}

export default App;
