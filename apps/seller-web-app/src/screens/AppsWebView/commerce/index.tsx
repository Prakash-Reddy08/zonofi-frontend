import React, { Suspense } from 'react';
import { LoadingSpinner } from '@zonofi/shared';
import RemoteApp from 'commerce-web-app/Module';

const CommerceWebApp: React.FC = () => {
  return (
    <div style={{ flex: 1 }}>
      <Suspense
        fallback={
          <div style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </div>
        }
      >
        <RemoteApp />
      </Suspense>
    </div>
  );
};

export default CommerceWebApp;
