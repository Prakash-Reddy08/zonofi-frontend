/* eslint-env serviceworker, browser */
/* global firebase */
/* eslint-disable no-restricted-globals */

importScripts(
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js'
);
importScripts(
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js'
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

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    '[firebase-messaging-sw.js] Received background message',
    payload
  );

  const notificationTitle = payload.notification?.title || 'New Notification';
  const notificationOptions = {
    body: payload.notification?.body || '',
    icon: payload.notification?.icon || '/favicon.ico',
    badge: '/badge-72x72.png',
    data: payload.data,
    tag: payload.data?.tag || `notification-${Date.now()}`,
    requireInteraction: payload.data?.requireInteraction === 'true',
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const urlToOpen = event.notification.data?.url || '/seller/';
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientsArr) => {
        for (const client of clientsArr) {
          if (client.url.includes(self.location.origin) && 'focus' in client) {
            client.postMessage({
              type: 'NOTIFICATION_CLICKED',
              data: event.notification.data,
            });
            return client.focus();
          }
        }
        if (self.clients.openWindow) return self.clients.openWindow(urlToOpen);
      })
  );
});
