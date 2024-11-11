import React, { useContext } from 'react';
import './zoey-header.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  closeZoeyDrawer,
  dispatch,
  updateZoeyScreen,
} from '@zonofi/seller-rtk-store';
import { Button } from '@mui/material';

export const ZoeyHeader: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div className="zoey-header">
      <div className="zoey-header-name">
        <COMMS_SVGS.ZoeyIcon className="zoey-header-zoey-icon" />
        <span
          style={{ ...theme.fontConfig.semiBoldRegFW }}
          className=" comms-font-size-heading"
        >
          ZöAI
        </span>
      </div>
      <Button className="zoey-header-close">
        <img
          src={SHARED_SVGS.CloseIconOutline}
          onClick={() => {
            dispatch(updateZoeyScreen('chat'));
            dispatch(closeZoeyDrawer());
          }}
          alt="chat"
        />
      </Button>
    </div>
  );
};
