import React from 'react';
import { Button, Platform, Text, View } from 'react-native';
import { LoginForm, OtpCardForm } from '@zonofi/auth-stack';
import { Provider } from 'react-redux';
import { persistor, store } from '@zonofi/store';
import { PersistGate } from 'redux-persist/integration/react';
import { fonts } from '../fonts';


export function App() {
  return (
    <>
    <style type="text/css">{fonts}</style>
      <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <View style={{ backgroundColor: 'red' }}>
          <Text style={{ fontFamily: 'mulishbold' }}>{'HEEL'}</Text>
          <OtpCardForm
            mobileNumber="8888888888"
            otpCode="2046"
            navigateToLoginScreen={() => {}}
          />
        </View>
      </PersistGate>
    </Provider>
    </>
    
  );
}

export default App;
