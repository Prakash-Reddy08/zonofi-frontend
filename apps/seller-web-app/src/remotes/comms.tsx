import React, { lazy, Suspense } from 'react';
import { LoadingSpinner } from '@zonofi/shared';
import { loadRemote } from '@module-federation/enhanced/runtime';
import { Skeleton } from '@mui/material';

const RemoteApp = lazy(() =>
  import('comms/Module')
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

export const CommsWebApp: React.FC = () => {
  return (
    <Suspense
      fallback={
        <Skeleton
          variant="rounded"
          animation="wave"
          sx={{
            flex: 1,
            height: 'auto',
            borderRadius: '8px',
            margin: '10px 16px',
          }}
        />
      }
    >
      <RemoteApp />
    </Suspense>
  );
};
