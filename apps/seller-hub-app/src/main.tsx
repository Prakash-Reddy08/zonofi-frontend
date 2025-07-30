import * as ReactDOM from 'react-dom/client';

import App from './app/app';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// if ('serviceWorker' in navigator) {
//   window.addEventListener('load', () => {
//     navigator.serviceWorker
//       .register('/seller/seller-hub-service-worker.js', {
//         type: 'module',
//         scope: '/seller/',
//       })
//       .then((registration) => {
//         console.log('[PWA] SW registered:', registration);
//       })
//       .catch((error) => {
//         console.error('[PWA] SW registration failed:', error);
//       });
//   });
// }

root.render(
  // <StrictMode>
  <App />
  // </StrictMode>
);
