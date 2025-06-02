import './app.scss';
import { Routes, Route } from 'react-router-dom';
import { LoginSignupScreen } from './screens';
import { store } from '@zonofi/seller-rtk-store/root/store';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';

export default function App() {
  return (
            <ReduxProvider store={store}>

    <div className="app-container">
    <Routes>
      <Route path="/" element={<LoginSignupScreen />} />
      <Route path="/signup" element={<LoginSignupScreen />} />
      <Route path="/login" element={<LoginSignupScreen />} />

    </Routes>
    </div>
    </ReduxProvider>
  );
}
