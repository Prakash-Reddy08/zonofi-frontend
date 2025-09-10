/* eslint-env serviceworker, browser */
/* global firebase */
/* eslint-disable no-restricted-globals */
importScripts(
  'https://www.gstatic.com/firebasejs/12.2.1/firebase-app-compat.js'
);
importScripts(
  'https://www.gstatic.com/firebasejs/12.2.1/firebase-messaging-compat.js'
);

firebase.initializeApp({
  apiKey: 'AIzaSyCQOJR5UesDZDK0VBZifMDAei_hLZqk7jY',
  authDomain: 'zonodigital.firebaseapp.com',
  projectId: 'zonodigital',
  storageBucket: 'zonodigital.firebasestorage.app',
  messagingSenderId: '456126078185',
  appId: '1:456126078185:web:47f0137678bc426a04e478',
  measurementId: 'G-287V3E9BV3',
});

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    '[firebase-messaging-sw.js] Received background message',
    payload
  );

  const notificationTitle = payload.notification?.title || 'New Notification';
  const notificationOptions = {
    body: payload.notification?.body || '',
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
