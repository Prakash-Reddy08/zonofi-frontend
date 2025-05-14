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
import { initializeApp } from 'firebase/app';
import { collection, getDocs, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '../firebase.config';
import { getMessaging } from 'firebase/messaging';
import './animations/animations.css';
import './fonts.css';
import './app.scss';
import { setChonkyDefaults } from 'chonky';
import { ChonkyIconFA } from 'chonky-icon-fontawesome';

setChonkyDefaults({ iconComponent: ChonkyIconFA });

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
globalThis.sellerFirebaseMessaging = getMessaging(globalThis.sellerFirebaseApp);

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
