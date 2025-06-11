import './app.scss';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginSignupScreen } from './screens';
import { store } from '@zonofi/seller-rtk-store/root/store';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <div className="app-container">
        <Routes>
          <Route path="/signup" element={<LoginSignupScreen />} />
          <Route path="/login" element={<LoginSignupScreen />} />
          <Route path="/verifyOtp" element={<LoginSignupScreen />} />
          <Route path="/gstDetails" element={<LoginSignupScreen />} />
          <Route path="/withoutGstin" element={<LoginSignupScreen />} />
          <Route path="/companyDetails" element={<LoginSignupScreen />} />
          <Route path="/contactDetails" element={<LoginSignupScreen />} />
          <Route path="/businessCategory" element={<LoginSignupScreen />} />
          <Route path="/yourIndustry" element={<LoginSignupScreen />} />
          <Route path="/loading" element={<LoginSignupScreen />} />
          <Route path="/launch" element={<LoginSignupScreen />} />
          <Route path="*" element={<Navigate to="/signup" replace />} />
        </Routes>
      </div>
    </ReduxProvider>
  );
}
