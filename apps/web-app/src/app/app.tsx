import React from 'react';
import { Button, Platform, Text, View } from 'react-native';
import { LoginForm, OtpCardForm } from '@zonofi/auth-stack';
import { Provider } from 'react-redux';
import { persistor, store } from '@zonofi/store';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';
import { AppNavigator } from '../navigation';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
import PubNub from "pubnub";
import { PubNubProvider } from "pubnub-react";

export function App() {

  const pubNubClient = new PubNub({
    //TODO: Need to take from config
    publishKey: 'pub-c-adcaf030-d82b-4c08-aeed-533ad31f2eb6',
    subscribeKey: 'sub-c-d5bdba18-b415-11ec-8a86-d29fac035801',
    uuid: 'some-random-number-to-do',
  })
  return (
    <>
      <style type="text/css">{fonts}</style>
      <Provider store={store}>
      <PubNubProvider client={pubNubClient}>
        <PersistGate loading={null} persistor={persistor}>
            <AppNavigator />        
        </PersistGate>
        </PubNubProvider>
      </Provider>
    </>
  );
}

export default App;
