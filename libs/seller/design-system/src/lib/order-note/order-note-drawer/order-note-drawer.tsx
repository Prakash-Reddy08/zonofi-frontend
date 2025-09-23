import React from 'react';
import './order-note-drawer.scss';
import { Drawer } from '@mui/material';
import { OrderNoteCreateOrUpdate } from '../order-note-editor';
import { ZoSwitch } from '@zonofi/zo-components';
import { Mode } from '../types';
import { Z_SVGS } from '../../assets';

interface OrderNoteDrawerProps {
  open: boolean;
  closeDrawer: () => void;
  mode: Mode;
  setMode: React.Dispatch<React.SetStateAction<Mode>>;
}
export const OrderNoteDrawer: React.FC<OrderNoteDrawerProps> = ({
  open,
  closeDrawer,
  mode,
  setMode,
}) => {
  return (
    <Drawer
      open={open}
      onClose={() => {
        closeDrawer();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          backgroundColor: '#ECF0F5',
          zIndex: 999999,
        },
      }}
    >
      <div className="order-note-drawer-header">
        <span className="order-note-drawer-header-left primary-font-regular">
          Custom Fields
        </span>
        <div className="order-note-drawer-header-right">
          <div className="order-note-drawer-header-right-mode">
            <ZoSwitch
              checked={mode === Mode.JSON}
              onClick={() =>
                setMode((prev) => (prev === Mode.JSON ? Mode.UI : Mode.JSON))
              }
              color={`${mode === Mode.JSON ? '#2ABB7F' : '#F0F0F0'}`}
            />
            <span className="order-note-drawer-header-right-mode-text primary-font-regular">
              Dev Mode
            </span>
          </div>
          <div
            className="order-note-drawer-header-right-close"
            onClick={closeDrawer}
          >
            <img
              src={Z_SVGS.DrawerClose}
              alt="close-icon"
              className="order-note-drawer-header-right-close-icon"
            />
          </div>
        </div>
      </div>
      <OrderNoteCreateOrUpdate mode={mode} setMode={setMode} />
    </Drawer>
  );
};
