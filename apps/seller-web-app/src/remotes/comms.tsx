import React, { Suspense } from 'react';
import { LoadingSpinner } from '@zonofi/shared';
import { loadRemote } from '@module-federation/enhanced/runtime';

const RemoteApp = React.lazy(() => loadRemote('comms/Module') as any);

export const CommsWebApp: React.FC = () => {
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
