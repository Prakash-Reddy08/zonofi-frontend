import React from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor } from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';

function App(): JSX.Element {
  return (
    <PersistGate loading={null} persistor={persistor}>
      <AppNavigator />
    </PersistGate>
  );
}

export default App;
