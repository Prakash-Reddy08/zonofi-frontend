import React from 'react';
import { Drawer } from '@mui/material';
import {
  closeZoeyDrawer,
  dispatch,
  getZoeyDrawerIsOpen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZoeyChat } from '@zonofi/communication-zoey-stack';
import './zoey-drawer.scss';

export const ZoeyDrawer: React.FC<any> = () => {
  const isOpen = useAppSelector(getZoeyDrawerIsOpen);

  return (
    <Drawer
      open={isOpen}
      onClose={() => dispatch(closeZoeyDrawer())}
      anchor="right"
      PaperProps={{
        sx: { width: '80%', overflowX: 'hidden', zIndex: 999999 },
      }}
      style={{
        backdropFilter: 'blur(8px)',
      }}
      id="zoey-drawer-root"
    >
      <div className="zoey-drawer-main">
        <ZoeyChat />
      </div>
    </Drawer>
  );
};
