import React from 'react';
import { PersistGate as ReduxPersistGate } from 'redux-persist/integration/react';
import { persistor } from './store';

interface PersistGateProps {
  children: React.ReactNode;
  loading?: React.ReactNode;
}

export const PersistGate: React.FC<PersistGateProps> = ({
  children,
  loading = null,
}) => {
  return (
    <ReduxPersistGate loading={loading} persistor={persistor}>
      {children}
    </ReduxPersistGate>
  );
};
