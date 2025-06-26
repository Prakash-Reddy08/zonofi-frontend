import React, { Suspense } from 'react';

// Lazy load the remote component
// const RemoteApp = React.lazy(() => import('vite-app-sub-1/App'));
import RemoteApp from 'vite-app-sub-1/App';

const RemoteAppWrapper: React.FC = () => {
  //   console.log(RemoteApp);
  return (
    <div style={{ margin: '20px 0' }}>
      <h2>Loading Remote App:</h2>
      <Suspense
        fallback={
          <div
            style={{
              padding: '20px',
              border: '2px dashed #ccc',
              textAlign: 'center' as const,
              backgroundColor: '#f5f5f5',
            }}
          >
            Loading Remote App...
          </div>
        }
      >
        <RemoteApp />
      </Suspense>
    </div>
  );
};

export default RemoteAppWrapper;
