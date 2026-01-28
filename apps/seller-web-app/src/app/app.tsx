import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { LoadingSpinner, ThemeContextProvider } from '@zonofi/shared';

import { persistor, store } from '@zonofi/seller-rtk-store';

import {
  GraphQLReduxContext,
  persistor as graphQLPersistor,
  store as graphQLStore,
} from '@zonofi/graph-ql-store';

// 🔥 ROUTES LAZY LOADED (big win)
const Routes = React.lazy(() =>
  import('../navigation').then((module) => ({ default: module.Routes }))
);
const Controller = React.lazy(() =>
  import('./controller').then((module) => ({ default: module.Controller }))
);

// -------------------------------
// 🔹 LIGHTWEIGHT APP SHELL
// -------------------------------
const App: React.FC = () => {
  const [i18nReady, setI18nReady] = useState(false);

  // ----------------------------------
  // 🔹 i18n (AFTER FIRST PAINT)
  // ----------------------------------
  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { i18nService } = await import('@zonofi/i18n');
      if (!i18nService.isInitialized()) {
        await i18nService.initialize({});
      }
      if (!cancelled) setI18nReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // ----------------------------------
  // 🔹 FIREBASE (AFTER PAINT)
  // ----------------------------------
  useEffect(() => {
    import('./firebase-init');
  }, []);

  // ----------------------------------
  // 🔹 THIRD-PARTY SDKs (IDLE TIME)
  // ----------------------------------
  useEffect(() => {
    requestIdleCallback?.(() => {
      import('@zonofi/shared').then((m) => {
        m.loadFacebookSDK();
      });
    });
  }, []);

  // ----------------------------------
  // 🔹 RENDER ASAP (DON'T BLOCK LCP)
  // ----------------------------------
  return (
    <div className="app">
      <ReduxProvider store={store}>
        <PersistGate persistor={persistor} loading={null}>
          <ReduxProvider store={graphQLStore} context={GraphQLReduxContext}>
            <PersistGate persistor={graphQLPersistor} loading={null}>
              <ThemeContextProvider>
                <Router>
                  <Suspense
                    fallback={
                      <div className="app-loading">
                        <LoadingSpinner size="large" />
                      </div>
                    }
                  >
                    {/* Shell renders immediately */}
                    {i18nReady ? <Routes /> : <LoadingSpinner size="large" />}
                    <Controller />
                  </Suspense>
                </Router>
              </ThemeContextProvider>
            </PersistGate>
          </ReduxProvider>
        </PersistGate>
      </ReduxProvider>
    </div>
  );
};

export default App;
