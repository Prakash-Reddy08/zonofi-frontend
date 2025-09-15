import './app.scss';
import './fonts.css';
import { Provider } from 'react-redux';
import { AppNavigator } from '../navigation';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import {
  LoadingScreen,
  NotificationToastProvider,
  useInstaller,
} from '@zonofi/seller-hub';
import { firebaseConfig } from '../firebase';
import { initializeApp } from 'firebase/app';
import { getMessaging } from 'firebase/messaging';

globalThis.sellerHubFirebaseApp = initializeApp(firebaseConfig);

const getFirebaseMessaging = async () => {
  try {
    // Add a small delay to ensure app is fully initialized
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Check if we're in a supported environment
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      globalThis.sellerHubFirebaseMessaging = getMessaging(
        globalThis.sellerHubFirebaseApp
      );
      console.log('Firebase messaging initialized successfully');
    } else {
      console.warn("This browser doesn't support Firebase messaging");
    }
  } catch (error) {
    console.error('Error initializing messaging service:', error);
  }
};

getFirebaseMessaging();

export function App() {
  useInstaller();

  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <BrowserRouter basename="/seller/">
          <NotificationToastProvider>
            <AppNavigator />
          </NotificationToastProvider>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
