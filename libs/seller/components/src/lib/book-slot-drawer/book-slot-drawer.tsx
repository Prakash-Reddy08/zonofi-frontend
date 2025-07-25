import { Drawer } from '@mui/material';
import React from 'react';
import { InlineWidget, PopupButton, PopupWidget } from 'react-calendly';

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
        },
      }}
      className="book-slot-drawer"
    >
      <div className="book-slot-drawer-header"></div>
      <div className="book-slot-drawer-body">
        <div className="book-slot-drawer-body-title-section"></div>
        <InlineWidget url="https://calendly.com/shahbaz-ali-zonoapp" />
      </div>
    </Drawer>
  );
};
