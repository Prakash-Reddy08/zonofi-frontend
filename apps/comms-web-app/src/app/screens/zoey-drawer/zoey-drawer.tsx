import React from 'react';
import { Drawer } from '@mui/material';
import './zoey-drawer.scss';
import {
  closeZoeyDrawer,
  dispatch,
  getZoeyDrawerIsOpen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZoeyFooter } from '@zonofi/communication-zoey-stack';

export const ZoeyDrawer: React.FC<any> = () => {
  const isOpen = useAppSelector(getZoeyDrawerIsOpen);

  return (
    <Drawer
      open={isOpen}
      onClose={() => dispatch(closeZoeyDrawer())}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="zoey-drawer-root"
    >
      <div className="zoey-drawer-main">
        <div className="zoey-chat"></div>
        <ZoeyFooter />
      </div>
    </Drawer>
  );
};
