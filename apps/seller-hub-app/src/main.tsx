import * as ReactDOM from 'react-dom/client';
import App from './app/app';

// 👉 Add this import for PWA support
import { registerSW } from 'virtual:pwa-register';

// 👉 Initialize and register service worker
const updateSW = registerSW({
  onNeedRefresh() {
    updateSW(true);
    window.location.reload();
  },
  onOfflineReady() {
    console.log('App is ready for offline use.');
  },
});

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(<App />);
