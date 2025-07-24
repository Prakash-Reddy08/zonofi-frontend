import React from 'react';
import { Provider } from 'react-redux';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from '../navigation';
import { ThemeContextProvider } from '@zonofi/shared';
import './fonts.css';
import './app.scss';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '../firebase.config';

// Firebase setup for web
globalThis.sellerFirebaseApp = initializeApp(firebaseConfig);
globalThis.sellerFirebasedb = getFirestore(globalThis.sellerFirebaseApp);

export function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeContextProvider>
          <AppNavigator />
        </ThemeContextProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
