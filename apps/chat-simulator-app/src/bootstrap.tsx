import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import React from 'react';

import App from './app/app';

// Function to initialize the app with the correct store
async function initializeApp() {
  let store;

  try {
    // @ts-expect-error - Dynamic import for module federation
    const gandalfModule = await import('gandalf/Store');
    store = gandalfModule.sharedStore || gandalfModule.default;
    console.log('Using shared store from host');
  } catch (error) {
    console.warn(
      'Could not load shared store from host, using local store:',
      error
    );
    // Fallback to local store
    const { store: localStore } = await import('@zonofi/seller-rtk-store');
    store = localStore;
  }

  const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
  );

  root.render(
    <StrictMode>
      <BrowserRouter>
        <ReduxProvider store={store}>
          <App />
        </ReduxProvider>
      </BrowserRouter>
    </StrictMode>
  );
}

// Initialize the app
initializeApp();
