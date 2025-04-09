import React, { Suspense, useEffect } from 'react';
import { Routes } from '../navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ToastComponent } from '@zonofi/seller-design-system';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeContextProvider, loadFacebookSDK } from '@zonofi/shared';
import {
  getIsAuthenticated,
  getUserId,
  persistor,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { bugsnagService } from '@zonofi/seller-utilities';
import EStyleSheet from 'react-native-extended-stylesheet';
import { initializeApp } from '@firebase/app';
import { firebaseConfig } from '../firebase.config';
import { getMessaging } from '@firebase/messaging';
import './animations/animations.css';
import './fonts.css';
import './app.scss';
import usertour from 'usertour.js';

const rem = 1;
EStyleSheet.build({
  $rem: rem,
});

window.onerror = (msg, url, lineNo, columnNo, error) => {
  console.log(error);
  bugsnagService.notify({
    error,
  });
};

// Firebase setup for web
globalThis.sellerFirebaseApp = initializeApp(firebaseConfig);
globalThis.sellerFirebaseMessaging = getMessaging(globalThis.sellerFirebaseApp);

const InnerApp: React.FC = () => {
  const USER_ID = useAppSelector(getUserId);

  const isAuthenticated = useAppSelector(getIsAuthenticated);

  useEffect(() => {
    if (process.env.NX_APP_ENV === 'QA' && USER_ID && USER_ID.length > 0) {
      usertour.init(process.env.NX_USERTOUR_ENV_TOKEN_QA);
      console.log('triggered');
      console.log(
        'USER_ID, NX_ENV, token : ',
        USER_ID,
        process.env.NX_APP_ENV,
        process.env.NX_USERTOUR_ENV_TOKEN_QA
      );
      // usertour.init(process.env.NX_USERTOUR_ENV_TOKEN_QA);
      if (isAuthenticated) {
        usertour.identify(USER_ID, {
          name: 'QA',
        });
      }
    }
  }, [USER_ID]);

  return (
    <>
      <ThemeContextProvider>
        <Router>
          <Routes />
        </Router>
      </ThemeContextProvider>
      <ToastComponent />
    </>
  );
};

const App: React.FC = () => {
  useEffect(() => {
    loadFacebookSDK();
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="app">
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <InnerApp />
            <ToastComponent />
          </PersistGate>
        </ReduxProvider>
      </div>
    </Suspense>
  );
};

export default App;
