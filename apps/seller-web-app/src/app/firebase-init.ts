import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, isSupported } from '@firebase/messaging';
import { firebaseConfig } from '../firebase.config';

const app = initializeApp(firebaseConfig);

(globalThis as any).sellerFirebaseApp = app;
(globalThis as any).sellerFirebasedb = getFirestore(app);

(async () => {
  try {
    if (await isSupported()) {
      (globalThis as any).sellerFirebaseMessaging = getMessaging(app);
    }
  } catch (err) {
    console.error('Firebase messaging init failed', err);
  }
})();
