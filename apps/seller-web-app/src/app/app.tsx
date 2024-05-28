import React, { Suspense } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Routes } from '../navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-components';
import { BrowserRouter as Router } from 'react-router-dom';
import {
  SharedDataProvider,
  ThemeContextProvider,
  loadFacebookSDK,
} from '@zonofi/shared';
import { persistor, store } from '@zonofi/seller-rtk-store';
import { bugsnagService } from '@zonofi/seller-utilities';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './animations/animations.css';
import { initializeApp } from '@firebase/app';
import { firebaseConfig } from '../firebase.config';
import { getMessaging } from '@firebase/messaging';
import './styles.css';
import './fonts.css';
import { isWeb } from '@zonofi/common';
import { continueChat } from '@typebot.io/bot-engine'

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
    continueChat({
      ...{},
      sessionId: "c.req.param('sessionId')",
      origin: "c.req.header('origin')",
    }).then((x) => {
      console.log(x);
    })
  }, []);

  return (
    <SharedDataProvider>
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
    </SharedDataProvider>
  );
};
