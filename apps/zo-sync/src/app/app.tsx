import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {
  Home,
  SettingInstructions,
  Settings,
  Syncfiles,
  Login,
} from '../screens';
import './app.scss';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/syncfile" element={<Syncfiles />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/setting" element={<SettingInstructions />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default App;
