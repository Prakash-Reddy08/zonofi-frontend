import { FirebaseApp, initializeApp } from 'firebase/app';
import {
  Messaging,
  getMessaging,
  getToken,
  onMessage,
} from 'firebase/messaging';
import { ErrorVariants, getConfigValue } from '@zonofi/shared';
import { useEffect } from 'react';
import { dispatch, showToast } from '@zonofi/seller-rtk-store';

export const firebaseConfig = {
  apiKey: getConfigValue('FIREBASE_API_KEY'),
  authDomain: getConfigValue('FIREBASE_AUTH_DOMAIN'),
  projectId: getConfigValue('FIREBASE_PROJECT_ID'),
  storageBucket: getConfigValue('FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: getConfigValue('FIREBASE_MESSAGING_SENDER_ID'),
  appId: getConfigValue('FIREBASE_APP_ID'),
  measurementId: getConfigValue('FIREBASE_MEASUREMENT_ID'),
};

const onMessageListener = (messaging: Messaging) =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });

export const usePushNotificationService = () => {
  let firebaseApp: FirebaseApp | null | undefined = null;
  let messaging: Messaging | null = null;

  const initializeFirebaseApp = () => {
    firebaseApp = initializeApp(firebaseConfig);
  };

  const getMessagingConfig = () => {
    if (firebaseApp) {
      messaging = getMessaging(firebaseApp);
    }
  };

  const getClientToken = () => {
    if (messaging) {
      return getToken(messaging, {
        vapidKey: getConfigValue('FIREBASE_VAPID_KEY'),
      })
        .then((currentToken) => {
          if (currentToken) {
            console.log('current token for client: ', currentToken);
            return currentToken;
          } else {
            console.log(
              'No registration token available. Request permission to generate one.'
            );
            return null;
          }
        })
        .catch((err) => {
          console.log('An error occurred while retrieving token. ', err);
          // catch error while creating client token
          return null;
        });
    }
    return null;
  };

//   const addMessageListener = () => {
    if (messaging) {
      console.log('adding foreground handler');
      onMessageListener(messaging)
        .then((payload: any) => {
          console.log(payload);
          dispatch(
            showToast({
              message: payload?.notification?.body,
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: '',
            })
          );
        })
        .catch((err) => console.log('failed: ', err));
    }
//   };

  return {
    initializeFirebaseApp,
    getMessagingConfig,
    getClientToken,
    // addMessageListener,
    messaging
  };
};
