import './app.scss';
import './fonts.css';
import { Provider } from 'react-redux';
import { AppNavigator } from '../navigation/app-navigator';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import {
  LoadingScreen,
  TripModalGroup,
  NetworkContextProvider,
  NotificationToastProvider,
  Toast,
  useInstaller,
} from '@zonofi/seller-hub';

import { useEffect, useState } from 'react';
import { i18nService } from '@zonofi/i18n';
import { ErrorBoundary } from './error-boundry';
import { VersionUpdateListener } from './version-update-listener';
import { tripModalGroupRef } from '../global-modal-ref';

export function App() {
  useInstaller();

  const [i18nReady, setI18nReady] = useState(false);

  useEffect(() => {
    if (!i18nService.isInitialized())
      i18nService.initialize({}).then(() => setI18nReady(true));
  }, []);

  if (!i18nReady) {
    return <LoadingScreen />;
  }

  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <BrowserRouter>
          <div className="app-container">
            <NetworkContextProvider>
              <NotificationToastProvider>
                <ErrorBoundary>
                  <Toast />
                  {/*<VersionUpdateListener />*/}
                  <AppNavigator />
                  <TripModalGroup ref={tripModalGroupRef} />
                </ErrorBoundary>
              </NotificationToastProvider>
            </NetworkContextProvider>
          </div>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
