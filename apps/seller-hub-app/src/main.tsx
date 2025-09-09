import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import { registerSW } from 'virtual:pwa-register';

// Initialize service workers
const initializeServiceWorkers = async () => {
  if (!('serviceWorker' in navigator)) {
    console.warn('Service workers not supported');
    return;
  }

  try {
    // First, check if Firebase messaging SW is already registered
    const registrations = await navigator.serviceWorker.getRegistrations();
    const firebaseSW = registrations.find(
      (reg) =>
        reg.scope.includes('/seller/') &&
        reg.active?.scriptURL.includes('firebase-messaging-sw.js')
    );

    // Register Firebase Messaging SW if not already registered
    if (!firebaseSW) {
      const messagingReg = await navigator.serviceWorker.register(
        '/seller/firebase-messaging-sw.js',
        {
          scope: '/seller/',
        }
      );
      console.log('Firebase Messaging SW registered:', messagingReg.scope);
      await messagingReg.update();
    }

    // Register PWA service worker
    const updateSW = registerSW({
      immediate: true,
      onNeedRefresh() {
        const confirmed = window.confirm('A new version is available. Reload?');
        if (confirmed) {
          updateSW(true);
        }
      },
      onOfflineReady() {
        console.log('App ready to work offline');
      },
    });
  } catch (err) {
    console.error('Service Worker registration failed:', err);
  }
};

// Register service workers after window load
// Initialize service workers when the page loads
window.addEventListener('load', initializeServiceWorkers);

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(<App />);
