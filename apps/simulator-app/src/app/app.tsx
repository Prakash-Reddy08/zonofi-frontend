import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ThemeContextProvider } from '@zonofi/shared';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { Simulator } from './simulator';

export const App: React.FC = () => {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeContextProvider>
          <Simulator />
        </ThemeContextProvider>
      </PersistGate>
    </ReduxProvider>
  );
};
