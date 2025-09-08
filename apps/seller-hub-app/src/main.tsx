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

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(<App />);
