import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { Home, Syncfiles, Login } from '../screens';
import { persistor, store } from '@zonofi/sync-store';
import { PersistGate } from 'redux-persist/integration/react';
import './app.scss';
import 'react-toastify/dist/ReactToastify.css';

const App: React.FC = () => {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Router>
          <Routes>
            <Route path="/syncfile" element={<Syncfiles />} />
            <Route path="/home" element={<Home />} />
            <Route path="/" element={<Login />} />
          </Routes>
        </Router>
      </PersistGate>
    </ReduxProvider>
  );
};

export default App;
