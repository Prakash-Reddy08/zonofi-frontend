import React, { Suspense } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Routes } from '../navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-design-system';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeContextProvider, loadFacebookSDK } from '@zonofi/shared';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { bugsnagService } from '@zonofi/seller-utilities';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './animations/animations.css';
import { initializeApp } from '@firebase/app';
import { firebaseConfig } from '../firebase.config';
import { getMessaging } from '@firebase/messaging';
import './styles.css';
import './fonts.css';
import * as Sentry from '@sentry/react';
import { isWeb } from '@zonofi/common';

const entireScreenWidth = Dimensions.get('window').width;
const rem = !isWeb() ? entireScreenWidth / 411 : 1;
EStyleSheet.build({
  $rem: rem,
});

window.onerror = (msg, url, lineNo, columnNo, error) => {
  console.log(error);
  bugsnagService.notify({
    error,
  });
};

globalThis.sellerFirebaseApp = initializeApp(firebaseConfig);
globalThis.sellerFirebaseMessaging = getMessaging(globalThis.sellerFirebaseApp);

export default () => {
  React.useEffect(() => {
    loadFacebookSDK();
  }, []);

  Sentry.init({
    dsn: 'https://ad358f785ef952f52bd446b85eeb8e0d@o4507724299042816.ingest.us.sentry.io/4507724302254080',
    integrations: [
      Sentry.browserTracingIntegration(),
      // Sentry.replayIntegration(),
    ],
    // Performance Monitoring
    tracesSampleRate: 1.0, //  Capture 100% of the transactions
    // Set 'tracePropagationTargets' to control for which URLs distributed tracing should be enabled
    tracePropagationTargets: ['localhost', /^https:\/\/yourserver\.io\/api/],
    // Session Replay
    replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
    replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
  });

  return (
    <Suspense fallback={null}>
      <SafeAreaProvider>
        <SafeAreaView
          // @ts-ignore
          style={{
            height: isWeb() ? '100vh' : '100%',
          }}
        >
          {/* <style type="text/css">{fonts}</style> */}
          <ReduxProvider store={store}>
            <PersistGate loading={null} persistor={persistor}>
              <ThemeContextProvider>
                <PaperProvider>
                  <Router>
                    <Routes />
                  </Router>
                </PaperProvider>
              </ThemeContextProvider>
              <ToastComponent />
            </PersistGate>
          </ReduxProvider>
        </SafeAreaView>
      </SafeAreaProvider>
    </Suspense>
  );
};
