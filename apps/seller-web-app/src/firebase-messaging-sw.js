// Scripts for firebase and firebase messaging
importScripts(
  'https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js'
);
importScripts(
  'https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js'
);

const config = {
  FIREBASE_API_KEY: 'AIzaSyCZL8vPAMrvXtkuQ7EfdDqYG32-P2HjeRU',
  FIREBASE_AUTH_DOMAIN: 'pharmconnect2.firebaseapp.com',
  FIREBASE_PROJECT_ID: 'pharmconnect2',
  FIREBASE_STORAGE_BUCKET: 'pharmconnect2.appspot.com',
  FIREBASE_MESSAGING_SENDER_ID: '279105871671',
  FIREBASE_APP_ID: '1:279105871671:web:c6972e8b7277b5bd7004b2',
  FIREBASE_MEASUREMENT_ID: 'G-NQP7J9LHGF',
};

// Initialize the Firebase app in the service worker by passing the generated config
var firebaseConfig = {
  apiKey: config.FIREBASE_API_KEY,
  authDomain: config.FIREBASE_AUTH_DOMAIN,
  projectId: config.FIREBASE_PROJECT_ID,
  storageBucket: config.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: config.FIREBASE_MESSAGING_SENDER_ID,
  appId: config.FIREBASE_APP_ID,
  measurementId: config.FIREBASE_MEASUREMENT_ID,
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  console.log('Received background message ', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
