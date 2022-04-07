/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
// @ts-ignore

import { RootNavigator } from '../navigation';
import { store, persistor } from '@zonofi/store';
import { Rewards } from '@zonofi/reward-stack';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* <RootNavigator /> */}
        <Rewards />
      </PersistGate>
    </Provider>
  );
};

export default App;
