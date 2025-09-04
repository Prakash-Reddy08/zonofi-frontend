import React, { Suspense, useEffect, useState } from 'react';
import { Routes } from '../navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ToastComponent } from '@zonofi/seller-design-system';
import { BrowserRouter as Router } from 'react-router-dom';
import {
  LoadingSpinner,
  ThemeContextProvider,
  loadFacebookSDK,
} from '@zonofi/shared';
import { persistor, store } from '@zonofi/seller-rtk-store';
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
import { initReactI18next } from 'react-i18next';
import { i18nNamespaces, i18nResources } from '@zonofi/i18n';
import { Controller } from './controller';

setChonkyDefaults({ iconComponent: ChonkyIconFA });

const rem = 1;
EStyleSheet.build({
  $rem: rem,
});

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

  // return <span>hello</span>;

  return (
    <Suspense
      fallback={
        <div className="app-loading">
          <LoadingSpinner size={'large'} />
        </div>
      }
    >
      <div className="app">
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeContextProvider>
              <Router>
                <Routes />
                <Controller />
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

// import React, { Suspense } from 'react';
// import { getFormattedAmount } from '@zonofi/common';
// // import { LoadingSpinner } from '@zonofi/shared/loading-spinner/loading-spinner';
// import { LoadingSpinner } from '@zonofi/shared';

// const App: React.FC = () => {
//   return (
//     <Suspense
//       fallback={
//         <div className="app-loading">
//           <LoadingSpinner size={'large'} />
//         </div>
//       }
//     >
//       <div className="app">
//         <div className="app-loading">
//           <LoadingSpinner size={'large'} />
//         </div>
//         <span>{getFormattedAmount(5697790)}</span>
//       </div>
//     </Suspense>
//   );
// };

export default App;
