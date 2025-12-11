import * as ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';

import App from './app/app';

if ('serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onRegisteredSW(swUrl, reg) {
      console.log('[PWA] Service worker registered:', swUrl, reg);
    },
    onOfflineReady() {
      console.log('[PWA] App ready for offline use');
    },
  });
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);
