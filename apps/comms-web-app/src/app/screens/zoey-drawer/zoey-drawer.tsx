import React from 'react';
import { Drawer } from '@mui/material';
import {
  closeZoeyDrawer,
  dispatch,
  getZoeyDrawerIsOpen,
  updateZoeyScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZoeyChat } from '@zonofi/communication-zoey-stack';
import './zoey-drawer.scss';

export const ZoeyDrawer: React.FC = () => {
  const isOpen = useAppSelector(getZoeyDrawerIsOpen);

  return (
    <Drawer
      open={isOpen}
      onClose={() => {
        dispatch(updateZoeyScreen('chat'));
        dispatch(closeZoeyDrawer());
      }}
      anchor="right"
      PaperProps={{
        sx: { width: '68%', overflowX: 'hidden', },
      }}
      
      style={{
        backdropFilter: 'blur(8px)',
        zIndex: 0
      }}
      id="zoey-drawer-root"
    >
      <div className="zoey-drawer-main">
        <ZoeyChat />
      </div>
    </Drawer>
  );
};
