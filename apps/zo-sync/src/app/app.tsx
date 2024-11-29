import './app.scss';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../components/Login';
import { Syncfiles } from '../components/syncfile';
import Settings from '../screens/settings/settings';
// import Sidebar from "../screens/sidebar/sidebar";
import SettingInstructions from '../screens/setting-instructions/setting-instructions';
import { Home } from '../screens/home/home';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/syncfile" element={<Syncfiles />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/setting" element={<SettingInstructions />} />
        {/* <Route path="/sidebar"  element={<Sidebar/>} /> */}
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default App;
