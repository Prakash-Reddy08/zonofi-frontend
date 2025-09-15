/* eslint-env serviceworker, browser */
/* global firebase */
/* eslint-disable no-restricted-globals */

// Only initialize if not already initialized by the main SW
if (!self.firebaseInitialized) {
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

  // Mark as initialized to prevent double initialization
  self.firebaseInitialized = true;
  console.log('🔥 Firebase messaging SW loaded');
}

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    '[firebase-messaging-sw.js] Received background message',
    payload
  );

  // Check if there are any visible clients (foreground)
  return self.clients
    .matchAll({ type: 'window', includeUncontrolled: true })
    .then((clients) => {
      const isVisible = clients.some(
        (client) => client.visibilityState === 'visible'
      );

      // Only show notification if no visible clients
      if (!isVisible) {
        const notificationTitle =
          payload.notification?.title || 'New Notification';
        const notificationOptions = {
          body: payload.notification?.body || '',
          data: payload, // Store complete payload,
          icon: './icon-192x192.png',
          badge: './notification-icon.png',
        };

        return self.registration.showNotification(
          notificationTitle,
          notificationOptions
        );
      }

      console.log('App is visible, skipping background notification');
      return Promise.resolve();
    });
});

// Handle notification clicks - keep it simple
self.addEventListener('notificationclick', (event) => {
  console.log('[firebase-messaging-sw.js] Notification clicked');

  // Close the notification
  event.notification.close();

  // Open/focus the app and send the complete data
  event.waitUntil(
    clients
      .matchAll({
        type: 'window',
        includeUncontrolled: true,
      })
      .then((clientList) => {
        // If app is already open, focus it and send data
        for (const client of clientList) {
          if (client.url.includes('/seller') && 'focus' in client) {
            client.focus();
            client.postMessage({
              type: 'NOTIFICATION_CLICK',
              payload: event.notification.data, // Complete notification data
            });
            return;
          }
        }

        // If app is not open, open it
        if (clients.openWindow) {
          return clients.openWindow('/seller/').then((client) => {
            // Send data once window is opened (with a small delay)
            setTimeout(() => {
              client?.postMessage({
                type: 'NOTIFICATION_CLICK',
                payload: event.notification.data,
              });
            }, 1000);
          });
        }
      })
  );
});
