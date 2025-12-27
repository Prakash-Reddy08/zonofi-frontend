import React from 'react';
import { AppNavigator } from './navigation/app-navigator';
import { PersistGate } from 'redux-persist/integration/react';
import './app.scss';

const App: React.FC = () => {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
      }}
    >
      <AppNavigator />
    </div>
  );
};

export default App;
