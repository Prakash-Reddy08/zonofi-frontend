import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { Home, Syncfiles, Login } from '../screens';
import './app.scss';
import { store } from '@zonofi/sync-store';
import 'react-toastify/dist/ReactToastify.css';

const App: React.FC = () => {
  return (
    <ReduxProvider store={store}>
      <Router>
        <Routes>
          <Route path="/syncfile" element={<Syncfiles />} />
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Login />} />
        </Routes>
      </Router>
    </ReduxProvider>
  );
};

export default App;
