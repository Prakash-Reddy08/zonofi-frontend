import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { AppNavigator } from './navigation/app-navigator';
import { PersistGate } from 'redux-persist/integration/react';
import {
  GraphQLReduxContext,
  persistor as graphQLPersistor,
  store as graphQLStore,
} from '@zonofi/graph-ql-store';
import './app.scss';

const App: React.FC = () => {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
      }}
    >
      {/* GraphQL store provider for standalone development */}
      <ReduxProvider store={graphQLStore} context={GraphQLReduxContext}>
        <PersistGate loading={null} persistor={graphQLPersistor}>
          <AppNavigator />
        </PersistGate>
      </ReduxProvider>
    </div>
  );
};

export default App;
