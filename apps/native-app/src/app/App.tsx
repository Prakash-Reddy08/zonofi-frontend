import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { store, persistor } from '@zonofi/store';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';

const App = () => {
  const pubNubClient = new PubNub({
    //TODO: Need to take from config
    publishKey: 'pub-c-adcaf030-d82b-4c08-aeed-533ad31f2eb6',
    subscribeKey: 'sub-c-d5bdba18-b415-11ec-8a86-d29fac035801',
    uuid: 'some-random-number-to-do',
  });
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <BottomSheetModalProvider>
            <PubNubProvider client={pubNubClient}>
              <RootNavigator />
            </PubNubProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </PersistGate>
    </Provider>
  );
};

export default App;
