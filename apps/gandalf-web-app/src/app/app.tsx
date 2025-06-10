import './app.scss';
import { Routes, Route, Navigate } from 'react-router-dom';
import {
  AgentSetupScreen,
  BuildKnowledgeScreen,
  LoginSignupScreen,
} from './screens';
import { store } from '@zonofi/seller-rtk-store/root/store';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import { WabaSetupScreen } from './screens/waba-setup-screen/waba-setup-screen';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <div className="app-container">
        <Routes>
          <Route path="/signup" element={<LoginSignupScreen />} />
          <Route path="/login" element={<LoginSignupScreen />} />
<<<<<<< HEAD
          <Route path="/agentSetup" element={<AgentSetupScreen />} />
          <Route path="/buildKnowledge" element={<BuildKnowledgeScreen />} />
          <Route path="/wabaSetup" element={<WabaSetupScreen />} />
=======
          <Route path="/verifyOtp" element={<LoginSignupScreen />} />
          <Route path="/gstDetails" element={<LoginSignupScreen />} />
          <Route path="/withoutGstin" element={<LoginSignupScreen />} />
          <Route path="/companyDetails" element={<LoginSignupScreen />} />
          <Route path="/contactDetails" element={<LoginSignupScreen />} />
          <Route path="/businessCategory" element={<LoginSignupScreen />} />
          <Route path="/yourIndustry" element={<LoginSignupScreen />} />
          <Route path="/loading" element={<LoginSignupScreen />} />
          <Route path="/launch" element={<LoginSignupScreen />} />
>>>>>>> df2fbee574496928bbe3236b8eebf7d098fc11b9
          <Route path="*" element={<Navigate to="/signup" replace />} />
        </Routes>
      </div>
    </ReduxProvider>
  );
}
