import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import {
  Home,
  SettingInstructions,
  Settings,
  Syncfiles,
  Login,
} from '../screens';
import './app.scss';
import { store } from '@zonofi/sync-store';

const App: React.FC = () => {
  return (
    <ReduxProvider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/syncfile" element={<Syncfiles />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/setting" element={<SettingInstructions />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </Router>
    </ReduxProvider>
  );
};

export default App;
