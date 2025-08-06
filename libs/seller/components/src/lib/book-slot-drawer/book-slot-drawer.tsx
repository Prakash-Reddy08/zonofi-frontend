import { Drawer } from '@mui/material';
import React from 'react';
import './book-slot-drawer.scss';
import { InlineWidget, PopupButton, PopupWidget } from 'react-calendly';
import { SHARED_SVGS } from '@zonofi/shared';

export const BookSlotDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  return (
    <Drawer
      open={isOpen}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '30%',
          overflowX: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
      className="book-slot-drawer"
    >
      <div className="book-slot-drawer-header primary-font-semibold">
        Need Help in Sign up Book Slot
        <img
          src={SHARED_SVGS.CloseCrossIcon}
          alt=""
          width={20}
          onClick={onClose}
          className="book-slot-drawer-header-close-icon"
        />
      </div>
      <div className="book-slot-drawer-body">
        <InlineWidget
          url="https://calendly.com/zotok-marketing/30min"
          className="book-slot-drawer-body-calendly-widget"
        />
      </div>
    </Drawer>
  );
};
