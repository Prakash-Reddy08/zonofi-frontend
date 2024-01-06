import React from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import {
  getUserData,
  persistor,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { DevTools } from 'jotai-devtools';
import { Provider, createStore } from 'jotai';

function App(): JSX.Element {
  const userId = useAppSelector(getUserData).id;

  const pubnub = new PubNub({
    publishKey: 'pub-c-adcaf030-d82b-4c08-aeed-533ad31f2eb6',
    subscribeKey: 'sub-c-d5bdba18-b415-11ec-8a86-d29fac035801',
    userId: `${userId}_CGD`,
  });

  pubnub.addListener({
    message: (msg) => {
      const pubnubUUID = pubnub.getUUID();

      if (pubnubUUID !== msg.publisher) {
        pubnub.addMessageAction(
          {
            channel: msg.channel,
            messageTimetoken: msg.timetoken,
            action: { type: 'status', value: 'delivered' },
          },
          function (status, response) {
            console.log(status, response);
          }
        );
      }
    },
  });

  const customStore = createStore();
  return (
    <Provider store={customStore}>
      <DevTools store={customStore} />
      <PersistGate loading={null} persistor={persistor}>
        <PubNubProvider client={pubnub}>
          <AppNavigator />
        </PubNubProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
