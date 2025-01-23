import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import React from 'react';
import { useReorderScreen } from './hooks/userReorderScreen';

export const ReorderScreen = () => {
  useReorderScreen();
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <LoadingSpinner />
    </div>
  );
};
