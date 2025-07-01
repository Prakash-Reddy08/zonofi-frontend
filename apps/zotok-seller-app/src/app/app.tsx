import './app.scss';
import './fonts.css';
import { Provider } from 'react-redux';
import { AppNavigator } from '../navigation';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import { SideDrawer } from '../layout/side-drawer/side-drawer';

export function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter basename="/seller">
          <AppNavigator />
          {/* <SideDrawer /> */}
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
