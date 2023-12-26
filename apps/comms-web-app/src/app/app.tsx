import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import React from 'react';
import { getUnixTime } from 'date-fns';
import { DevTools } from 'jotai-devtools';
import { useAtomsDebugValue } from 'jotai-devtools';
import { Provider, createStore } from 'jotai';

// Function to convert PubNub timetoken to JavaScript Date
function timetokenToDate(timetoken: string): Date {
  const timestamp = parseInt(timetoken) / 1_000_000; // Convert microseconds to milliseconds
  return new Date(timestamp);
}

// Function to convert JavaScript Date to PubNub timetoken
function dateToTimetoken(date: Date): string {
  return (getUnixTime(date) * 1_000_000).toString(); // Convert to microseconds and then to string
}

const pubnub = new PubNub({
  publishKey: 'pub-c-adcaf030-d82b-4c08-aeed-533ad31f2eb6',
  subscribeKey: 'sub-c-d5bdba18-b415-11ec-8a86-d29fac035801',
  userId: 'def6d6ba-9d6f-11ee-8c90-0242ac120002_CGD',
});

const today = new Date();

// Subtract one day from the current date
today.setDate(today.getDate() - 1);

// Output the new date, which will be yesterday's date
console.log(today);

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

const DebugAtoms = () => {
  useAtomsDebugValue();
  return null;
};

const customStore = createStore();

function App(): JSX.Element {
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
