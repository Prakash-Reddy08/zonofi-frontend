import './app.scss';
import './fonts.css';
import { Provider } from 'react-redux';
import { AppNavigator } from '../navigation';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import { LoadingScreen } from '@zonofi/seller-hub';
// import { ServiceWorkerDebug } from '../screens/service-worker-debug';

export function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <BrowserRouter basename="/seller/">
          <AppNavigator />
          {/* <ServiceWorkerDebug /> */}
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
