// Import the functions you need from the SDKs you need
import { getConfigValue } from '@zonofi/common';

export const firebaseConfig = {
  apiKey: getConfigValue('FIREBASE_API_KEY'),
  authDomain: getConfigValue('FIREBASE_AUTH_DOMAIN'),
  projectId: getConfigValue('FIREBASE_PROJECT_ID'),
  databaseUrl: getConfigValue('FIREBASE_DATABASE_URL'),
  storageBucket: getConfigValue('FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: getConfigValue('FIREBASE_MESSAGING_SENDER_ID'),
  appId: getConfigValue('FIREBASE_APP_ID'),
  measurementId: getConfigValue('FIREBASE_MEASUREMENT_ID'),
};
