import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import App from './app/app';
import { persistor, store } from '@zonofi/sync-store';
import { Bounce, ToastContainer } from 'react-toastify';
import { HashRouter as Router } from 'react-router-dom';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <ReduxProvider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <Router>
        <App />
        <ToastContainer
          position="top-right"
          autoClose={8000}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          theme="colored"
          transition={Bounce}
        />
      </Router>
    </PersistGate>
  </ReduxProvider>
);
