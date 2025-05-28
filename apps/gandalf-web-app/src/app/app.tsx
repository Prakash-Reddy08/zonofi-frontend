import './app.scss';
import { Routes, Route } from 'react-router-dom';
import { LoginSignupScreen } from './screens';
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginSignupScreen />} />
    </Routes>
  );
}
