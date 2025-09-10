import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import { registerSW } from 'virtual:pwa-register';

const updateSW = registerSW({
  onNeedRefresh() {
    // Called when new version is available
    const confirmed = window.confirm('A new version is available. Reload?');
    if (confirmed) {
      updateSW(true); // 🚀 reloads app with new version
    }
  },
  onOfflineReady() {
    console.log('App ready to work offline');
  },
});

// Register Firebase Cloud Messaging Service Worker
const registerFirebaseServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register(
        '/seller/firebase-messaging-sw.js'
      );

      console.log(
        'Firebase Service Worker registered successfully:',
        registration
      );

      // Wait for the service worker to be ready
      await navigator.serviceWorker.ready;
      console.log('Firebase Service Worker is ready');

      return registration;
    } catch (error) {
      console.error('Firebase Service Worker registration failed:', error);
      return null;
    }
  } else {
    console.warn('Service workers are not supported in this browser');
    return null;
  }
};

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// Register Firebase service worker and then render the app
registerFirebaseServiceWorker().then(() => {
  root.render(<App />);
});
