import React, { PropsWithChildren, useEffect, useMemo, useState } from 'react';
import './layout.scss';
import { Sidebar } from '../sidebar';
import { FeedDrawer } from '@zonofi/seller-components';
import {
  getWorkspaceId,
  getWorkspaces,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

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

  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaces = useAppSelector(getWorkspaces);
  const lowBalance = useMemo(() => {
    return workspaces &&
      workspaces?.find((workspace) => workspace.id === workspaceId)?.balance <
        1000
      ? true
      : false;
  }, [workspaces, workspaceId]);

  return (
    <div className={`layout ${lowBalance ? 'layout-reduced' : ''}`} id="layout">
      {viewportWidth > 766 && <Sidebar onOpenFeed={() => setIsOpen(true)} />}
      <div className="layout-content">{children}</div>
      <FeedDrawer open={isOpen} onCloseDrawer={() => setIsOpen(false)} />
    </div>
  );
};
