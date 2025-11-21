import React, { lazy, Suspense } from 'react';
import { LoadingSpinner } from '@zonofi/shared';
import { loadRemote } from '@module-federation/enhanced/runtime';

const RemoteApp = lazy(() =>
  loadRemote<{ default: React.ComponentType }>('super_admin/Module')
    .then((module) => {
      console.log('Remote loaded:', module);
      console.log('Remote React version:', React.version);
      return module;
    })
    .catch((err) => {
      console.error('Failed to load remote:', err);
      throw err;
    })
);

export const SuperAdminWebApp: React.FC = () => {
  return (
    <Suspense
      fallback={
        <div className="app-loading">
          <LoadingSpinner size={'large'} />
        </div>
      }
    >
      <RemoteApp />
    </Suspense>
  );
};
