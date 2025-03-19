import React, { useContext } from 'react';
import { ChatSVGS } from '@zonofi/chats-common';
import './chat-mobile-layout.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { COMMS_PNGS, COMMS_SVGS } from '../assets';

interface ChatMobileLayoutProps {
  children?: any;
  chatMobileStyle?: React.CSSProperties;
  mobileLayoutStyles?: React.CSSProperties;
}

export const ChatMobileLayout: React.FC<ChatMobileLayoutProps> = ({
  children,
  chatMobileStyle,
  mobileLayoutStyles,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="chat-mobile-layout" style={mobileLayoutStyles}>
      <div className="chat-mobile-layout-header-section">
        <div className="chat-mobile-layout-header">
          <div
            className="chat-mobile-layout-header-left-section"
            style={theme.fontConfig.semiBold}
          >
            9:41
          </div>
          <div className="chat-mobile-layout-header-center-section"></div>
          <div className="chat-mobile-layout-header-right-section">
            <img src={COMMS_PNGS.BatteryIcon} />
          </div>
        </div>

        <div className="chat-mobile-layout-user-header">
          <img src={COMMS_SVGS.ZotokCircle} />
          <span style={theme.fontConfig.semiBold}>Zotok powered by Zono</span>
        </div>
      </div>

      <div
        className="chat-mobile-layout-body"
        style={{
          ...chatMobileStyle,
          backgroundImage: `url(${SHARED_SVGS.ChatBackground})`,
          backgroundRepeat: 'repeat',
          backgroundColor: '#FCF9F3',
        }}
      >
        {children}
      </div>

      <div className="chat-mobile-layout-footer">
        <div className="chat-mobile-layout-footer-input">
          <img />
          <div className="chat-mobile-layout-footer-input-message" />
          <img />
          <img />
        </div>
        <div className="chat-mobile-layout-footer-home">
          <div className="chat-mobile-layout-footer-home-btn" />
        </div>
      </div>
    </div>
  );
};
