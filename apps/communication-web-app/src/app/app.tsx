import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { Text, View } from 'react-native';
// import { AppNavigator } from './navigation/app-navigator';

export function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* <AppNavigator /> */}
        <View>
          <Text>COMMUNICATION APP</Text>
        </View>
      </PersistGate>
    </Provider>
  );
}

export default App;
