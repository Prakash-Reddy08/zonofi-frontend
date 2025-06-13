import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { Routes } from '../navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ToastComponent } from '@zonofi/seller-design-system';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeContextProvider, loadFacebookSDK } from '@zonofi/shared';
import {
  persistor,
  store,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { bugsnagService } from '@zonofi/seller-utilities';
import EStyleSheet from 'react-native-extended-stylesheet';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '../firebase.config';
import { getMessaging } from '@firebase/messaging';
import './animations/animations.css';
import './fonts.css';
import './app.scss';
import { setChonkyDefaults } from 'chonky';
import { ChonkyIconFA } from 'chonky-icon-fontawesome';
import i18n from 'i18next';
import { TourController } from '@zonofi/seller-tour-stack';
import { initReactI18next } from 'react-i18next';
import { i18nNamespaces, i18nResources } from '@zonofi/i18n';
import { PaymentNudge } from '../components/PaymentNudge';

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

const App: React.FC = () => {
  const [i18nReady, setI18nReady] = useState(false);

  const [workspacesApi, workspacesApiResponse] = useLazyGetWorkspaceQuery();

  const lowBalance = useMemo(() => {
    return workspacesApiResponse && workspacesApiResponse?.[0]?.balance < 1000
      ? true
      : false;
  }, [workspacesApiResponse]);

  useEffect(() => {
    workspacesApi();
  }, []);

  useEffect(() => {
    if (!i18n.isInitialized) {
      i18n
        .use(initReactI18next)
        .init({
          resources: i18nResources,
          lng: 'en',
          fallbackLng: 'en',
          ns: i18nNamespaces,
          defaultNS: undefined, // no default namespace
          interpolation: {
            escapeValue: false,
          },
          react: {
            useSuspense: false,
          },
        })
        .then(() => setI18nReady(true));
    } else {
      setI18nReady(true);
    }
  }, []);

  useEffect(() => {
    loadFacebookSDK();
  }, []);

  if (!i18nReady) return <div>Loading...</div>;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="app">
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeContextProvider>
              <Router>
                {lowBalance && <PaymentNudge />}
                <Routes />
                <TourController />
              </Router>
            </ThemeContextProvider>
            <ToastComponent />
            <ToastComponent />
          </PersistGate>
        </ReduxProvider>
      </div>
    </Suspense>
  );
};

export default App;
