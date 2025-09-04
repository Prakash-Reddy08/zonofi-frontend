import React, { Suspense, useEffect, useState } from 'react';
import { getFormattedAmount } from '@zonofi/common';
import { Avatar, LoadingSpinner } from '@zonofi/shared';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { i18nNamespaces, i18nResources } from '@zonofi/i18n';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
// import { persistor, store } from '@test/store';
import { persistor, store } from '@zonofi/seller-rtk-store';
console.log('Store imported:', store); // Add this too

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

  if (!i18nReady) return <div>Loading...</div>;

  return (
    <Suspense
      fallback={
        <div className="app-loading">
          <LoadingSpinner size={'large'} />
        </div>
      }
    >
      <div className="app">
        {/* <ReduxProvider store={store}> */}
        {/* <PersistGate loading={<div>Loading.....</div>} persistor={persistor}> */}
        <div className="app-loading">
          <LoadingSpinner size={'large'} />
        </div>
        <span>{getFormattedAmount(5697790)}</span>
        <Avatar title={'Test Avatar'} />
        {/* </PersistGate> */}
        {/* </ReduxProvider> */}
      </div>
    </Suspense>
  );
};

export default App;
