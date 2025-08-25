import './app.scss';
import { store } from '@zonofi/seller-rtk-store';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import { AppNavigator } from './app-navigator/app-navigator';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '../firebase.config';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';

// Firebase setup for web
globalThis.sellerFirebaseApp = initializeApp(firebaseConfig);
globalThis.sellerFirebasedb = getFirestore(globalThis.sellerFirebaseApp);

export default function App() {
  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: 'c5d0a932-027b-4e46-a6ac-88975cc51e60',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });
  return (
    <ReduxProvider store={store}>
      <PubNubProvider client={pubnub}>
        <AppNavigator />
      </PubNubProvider>
    </ReduxProvider>
  );
}
