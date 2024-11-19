import React from 'react';
import { AppNavigator } from './navigation/app-navigator';
import './app.scss';
import { ZoeyDrawer } from './screens';

const App: React.FC = () => {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
      }}
    >
      <AppNavigator />
      <ZoeyDrawer />
    </div>
  );
};

export default App;
