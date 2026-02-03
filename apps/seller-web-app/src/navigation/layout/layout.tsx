import React, { PropsWithChildren, Suspense, useEffect, useState } from 'react';
import './layout.scss';
import { Sidebar } from '../sidebar';
import { FeedDrawer } from '@zonofi/seller-components';
import { LoadingSpinner } from '@zonofi/shared';
import { Skeleton } from '@mui/material';

export const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="layout" id="layout">
      {viewportWidth > 766 && <Sidebar onOpenFeed={() => setIsOpen(true)} />}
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
        <div className="layout-content">{children}</div>
        <FeedDrawer open={isOpen} onCloseDrawer={() => setIsOpen(false)} />
      </Suspense>
    </div>
  );
};
