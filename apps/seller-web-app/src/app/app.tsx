import React, { Suspense, useEffect } from 'react';
import { Routes } from '../navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ToastComponent } from '@zonofi/seller-design-system';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeContextProvider, loadFacebookSDK } from '@zonofi/shared';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { bugsnagService } from '@zonofi/seller-utilities';
import EStyleSheet from 'react-native-extended-stylesheet';
import { initializeApp } from '@firebase/app';
import { firebaseConfig } from '../firebase.config';
import { getMessaging } from '@firebase/messaging';
import './animations/animations.css';
import './fonts.css';
import './app.scss';
// import usertour from 'usertour.js';

// usertour.init('cm90wbq09049tvqhtn0ryei3y');
// usertour.identify('832701940913', {
//   name: 'user_1',
//   email: 'user1@abc.in',
//   signed_up_at: 'Apr 3, 2025, 10:39:05 AM',
// });

const steps = [{}, {}, {}];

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

const App: React.FC = () => {
  useEffect(() => {
    loadFacebookSDK();
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="app">
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeContextProvider>
              <Router>
                <Routes />
              </Router>
            </ThemeContextProvider>
            <ToastComponent />
          </PersistGate>
        </ReduxProvider>
      </div>
    </Suspense>
  );
};

export default App;
