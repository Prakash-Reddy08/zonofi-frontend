import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { RootNavigator } from '../navigation';
import { store, persistor } from '@zonofi/store';
import { RewardScreen } from '../screens';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RewardScreen navigation={undefined} route={undefined} />
        {/* <RootNavigator /> */}
      </PersistGate>
    </Provider>
  );
};

export default App;
