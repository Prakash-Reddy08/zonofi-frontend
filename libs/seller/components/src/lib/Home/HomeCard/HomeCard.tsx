import React, { ReactElement, ReactNode, useContext } from 'react';
import './HomeCard.scss';
import { ThemeContext } from '@zonofi/shared';
import { ChatSVGS } from '@zonofi/chats-common';

export const HomeCard: React.FC<{
  children: ReactNode | ReactElement;
  title: string;
  bgColor?: string;
  headerBtnText?: string;
  onClickTitleBtn?: () => any;
}> = ({ children, title, bgColor, headerBtnText, onClickTitleBtn }) => {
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
          <button className="home-card-btn" onClick={onClickTitleBtn} style={{alignItems:'center',
            display: 'flex',
            gap: 6,
            fontSize: 13,
            
            }}>
            {headerBtnText}
            <ChatSVGS.Redirect />
           
          </button>

        )}
      </div>
      {children}
    </div>
  );
};
