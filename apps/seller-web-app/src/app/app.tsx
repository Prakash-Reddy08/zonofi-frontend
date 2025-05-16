import React, { Suspense, useEffect, useRef } from 'react';
import { Routes } from '../navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ToastComponent } from '@zonofi/seller-design-system';
import { BrowserRouter as Router } from 'react-router-dom';
import {
  ThemeContextProvider,
  initializeUserChecklist,
  loadFacebookSDK,
} from '@zonofi/shared';
import {
  getIsAuthenticated,
  getUserData,
  getUserId,
  persistor,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { bugsnagService } from '@zonofi/seller-utilities';
import EStyleSheet from 'react-native-extended-stylesheet';
import { initializeApp } from 'firebase/app';
import { collection, getDocs, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '../firebase.config';
import { getMessaging } from '@firebase/messaging';
import './animations/animations.css';
import './fonts.css';
import './app.scss';
import { getTourProgress, updateTourProgress } from '@zonofi/seller-tour-stack';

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
globalThis.sellerFirebasedb = getFirestore(globalThis.sellerFirebaseApp);
try {
  (async () => {
    globalThis.sellerFirebaseMessaging = await getMessaging(
      globalThis.sellerFirebaseApp
    );
  })();
  console.log('No Error.');
} catch (error) {
  console.error('Error initilizing messaging service : ', error);
}

if (process.env.NX_APP_ENV === 'QA') {
  console.log(
    'firebase project Id : ',
    globalThis.sellerFirebasedb.app.options.projectId,
    ' does firebasedb app exist : ',
    globalThis.sellerFirebaseApp,
    ' does firebasedb exist : ',
    globalThis.sellerFirebasedb
  );

  (window as any).getChecklistTemplateSafe = async () => {
    while (!globalThis.sellerFirebasedb) {
      console.log('Waiting for Firestore...');
      await new Promise((r) => setTimeout(r, 200));
    }
    const snapshot = await getDocs(
      collection(globalThis.sellerFirebasedb, 'checklist_template')
    );
    console.log(
      'Template checklist:',
      snapshot.docs.map((d) => d.data())
    );
  };
}

const InnerApp: React.FC = () => {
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

  useEffect(() => {
    getTourProgress();
  }, []);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="app">
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <button
              onClick={() => {
                updateTourProgress('Ur5eADENsSthKKRWyO8X');
              }}
            >
              Click Me
            </button>
            <InnerApp />
            <ToastComponent />
          </PersistGate>
        </ReduxProvider>
      </div>
    </Suspense>
  );
};

export default App;
