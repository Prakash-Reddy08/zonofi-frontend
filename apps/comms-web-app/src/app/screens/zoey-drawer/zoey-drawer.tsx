import React from 'react';
import { Drawer } from '@mui/material';
import './zoey-drawer.scss';
import {
  closeZoeyDrawer,
  dispatch,
  getZoeyDrawerIsOpen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZoeyActionButton, ZoeyFooter } from '@zonofi/communication-zoey-stack';
import { COMMS_SVGS } from '@zonofi/communication-components';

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
        <div>
          {/* <ZoeyActionButton
            btnText="View Invoices"
            btnIcon={<COMMS_SVGS.Eye className={'zoey-input-reminder-eye'} />}
          /> */}
        </div>
        <ZoeyFooter />
      </div>
    </Drawer>
  );
};
