import React, { useContext } from 'react';

import './chat-mobile-layout.scss';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Z_SVGS } from '../assets';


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
    <div className="chat-mobile-layout-commerce" style={mobileLayoutStyles}>
      {/* <div className="chat-mobile-layout-header">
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
        </div> */}

      <div className="chat-mobile-layout-user-header">
        <div className="chat-mobile-layout-user-header-arrow">
          <CustomSvg
            svg={SHARED_SVGS.ArrowLeftFC}
            colors={{ fill: '#ffffff' }}
            width={20}
            height={20}
            className="left-back-arrow"
          />
        </div>
        <div className="chat-mobile-layout-user-header-title">
          ZoTok <img src={Z_SVGS.GreenSuccessTick} alt="GreenSuccessTick" className='chat-mobile-layout-user-header-title-img' />
        </div>

        <div className="chat-mobile-layout-user-header-end">
          <CustomSvg
            colors={{ fill: '#ffffff' }}
            svg={SHARED_SVGS.KebabMenuIconFC}
            width={20}
            height={20}
            className="kebab-menu-icon"
          />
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

      {/* <div className="chat-mobile-layout-footer">
        <div className="chat-mobile-layout-footer-input">
          <img />
          <div className="chat-mobile-layout-footer-input-message" />
          <img />
          <img />
        </div>
        <div className="chat-mobile-layout-footer-home">
          <div className="chat-mobile-layout-footer-home-btn" />
        </div>
      </div> */}
    </div>
  );
};
