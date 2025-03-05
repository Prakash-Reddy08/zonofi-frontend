import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Home, Syncfiles, Login } from '../screens';
import './app.scss';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useApp } from './useApp';
import CustomInstruction from '../screens/settings/customInstruction';


const App: React.FC = () => {
  useApp();

  return (  
    <>
      <ToastContainer />
      <Router>
        <Routes>
          <Route path="/syncfile" element={<Syncfiles />} />
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Login />} />
          <Route path="/CustomInstruction" element={<CustomInstruction />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
