import React, { ReactElement, ReactNode, useContext } from 'react';
import './HomeCard.scss';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import { ChatSVGS } from '@zonofi/chats-common';
import { Button } from '@mui/material';

import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

export const HomeCard: React.FC<{
  children: ReactNode | ReactElement;
  title: string;
  bgColor?: string;
  isZoAi?: boolean;
  headerBtnText?: string;
  onClickTitleBtn?: () => any;
}> = ({
  children,
  title,
  bgColor,
  headerBtnText,
  onClickTitleBtn,
  isZoAi = false,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className="home-card"
      style={bgColor ? { backgroundColor: bgColor } : {}}
    >
      <div className="home-card-header">
        <span
          className="home-card-title"
          style={{ ...theme.fontConfig.semiBold }}
        >
          {title}
        </span>
        {headerBtnText && (
          <button
            className="home-card-btn"
            onClick={onClickTitleBtn}
            style={{
              alignItems: 'center',
              display: 'flex',
              gap: 6,
              fontSize: 13,
            }}
          >
            {headerBtnText}
            <ChatSVGS.Redirect />
          </button>
        )}
        {isZoAi && (
          <div style={{marginTop:-9}}>
            <Button
              className="thread-left-panel-zoey-btn comms-font-size-regular"
              variant="contained"
              onClick={onClickTitleBtn}
              style={{ ...theme.fontConfig.medium, ...globalStyles.mL16, }}
            >
              <COMMS_SVGS.ZoeyIcon className="thread-left-panel-zoey-icon"  />
              ZöAI
            </Button>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};
