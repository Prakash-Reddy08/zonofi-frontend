import { getApp, initializeApp } from 'firebase/app';
import { getMessaging, Messaging, getToken } from 'firebase/messaging';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';

export const firebaseConfig = {
  apiKey: 'AIzaSyCQOJR5UesDZDK0VBZifMDAei_hLZqk7jY',
  authDomain: 'zonodigital.firebaseapp.com',
  projectId: 'zonodigital',
  storageBucket: 'zonodigital.firebasestorage.app',
  messagingSenderId: '456126078185',
  appId: '1:456126078185:web:47f0137678bc426a04e478',
  measurementId: 'G-287V3E9BV3',
};
// Initialize Firebase app with a unique name
const APP_NAME = 'seller-hub-app';

export const getFirebaseApp = () => {
  try {
    return getApp(APP_NAME);
  } catch {
    return initializeApp(firebaseConfig, APP_NAME);
  }
};

export const firebaseApp = getFirebaseApp();

export const getFirebaseMessaging = async (
  serviceWorkerRegistration?: ServiceWorkerRegistration
): Promise<Messaging | null> => {
  if (typeof window === 'undefined') return null; // Skip SSR

  try {
    // Wait for service worker registration first
    if (!('serviceWorker' in navigator)) {
      console.warn('Service workers not supported');
      return null;
    }

    const registration =
      serviceWorkerRegistration || (await navigator.serviceWorker.ready);
    console.log('Service worker ready:', registration.scope);

    // Request notification permission if needed
    if (Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        console.log('Notification permission not granted');
        return null;
      }
      console.log(permission);
    }

    // Initialize messaging after SW is ready
    const messaging = getMessaging(firebaseApp);
    console.log('Messaging initialized with app:', firebaseApp.name);
    return messaging;
  } catch (e) {
    console.warn('Messaging not ready', e);
    return null;
  }
};

export const getFCMToken = async (
  messaging: Messaging,
  registration?: ServiceWorkerRegistration
) => {
  try {
    const token = await getToken(messaging, {
      vapidKey: getConfigValue('FIREBASE_VAPID_KEY'),
      serviceWorkerRegistration: registration,
    });
    return token;
  } catch (e) {
    console.warn('Unable to get FCM token', e);
    return null;
  }
};
