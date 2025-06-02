import './app.scss';
import { Routes, Route } from 'react-router-dom';
import { LoginSignupScreen } from './screens';
import { store } from '@zonofi/seller-rtk-store/root/store';
import { Provider as ReduxProvider } from 'react-redux';

export default function App() {
  return (
            <ReduxProvider store={store}>

    <div className="app-container">
    <Routes>
      <Route path="/" element={<LoginSignupScreen />} />
    </Routes>
    </div>
    </ReduxProvider>
  );
}
