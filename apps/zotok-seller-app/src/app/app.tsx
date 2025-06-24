import './app.scss';
import './fonts.css';
import { Provider } from 'react-redux';
import { AppNavigator } from '../navigation';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';

export function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter basename="/seller">
          <AppNavigator />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
