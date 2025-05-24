// import { AppRegistry } from 'react-native';
// import App from './app/app';

// console.warn = () => {};
// AppRegistry.registerComponent('main', () => App);
// AppRegistry.runApplication('main', {
//   rootTag: document.getElementById('root'),
// });

import React, { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import './polyfills';


import App from './app/app';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  // <StrictMode>
    <App />
  // </StrictMode>
);
