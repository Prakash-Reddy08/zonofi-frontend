import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// import { store } from '@zonofi/seller-rtk-store';
// import { Provider as ReduxProvider } from 'react-redux';
import React from 'react';

import App from './app/app';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <StrictMode>
    <BrowserRouter>
      {/* <ReduxProvider store={store}> */}
      <App />
      {/* </ReduxProvider> */}
    </BrowserRouter>
  </StrictMode>
);
