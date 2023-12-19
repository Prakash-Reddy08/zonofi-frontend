import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import _ from 'lodash';
import React from 'react';

const pubnub = new PubNub({
  publishKey: 'pub-c-adcaf030-d82b-4c08-aeed-533ad31f2eb6',
  subscribeKey: 'sub-c-d5bdba18-b415-11ec-8a86-d29fac035801',
  uuid: _.uniqueId(),
});

function App(): JSX.Element {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <PubNubProvider client={pubnub}>
          <AppNavigator />
        </PubNubProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
