/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { UpiOptions } from '@zonofi/payment-stack';
// @ts-ignore

import { RootNavigator } from '../navigation';
import { store, persistor } from '@zonofi/store';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
<<<<<<< Updated upstream
        <RootNavigator />
        {/* <UpiOptions /> */}
=======
        {/* <RootNavigator /> */}
        <UpiOptions />
>>>>>>> Stashed changes
      </PersistGate>
    </Provider>
  );
};

export default App;
