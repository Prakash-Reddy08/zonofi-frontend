import * as ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';

import App from './app/app';

registerSW({
  immediate: true,
  onRegisteredSW(swUrl, registration) {
    console.log('Service Worker registered:', swUrl);
    console.log('Scope:', registration?.scope);
  },
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', (event) => {
    if (event.data?.type === 'NEW_VERSION_READY') {
      console.log('New version available → reloading');
      window.location.reload();
    }
  });
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(<App />);
