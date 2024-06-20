import React, { ReactElement, ReactNode, useContext } from 'react';
import './HomeCard.scss';
import { ThemeContext } from '@zonofi/shared';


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
        <button
          className="home-card-title"
          style={{ color: '#222B45', textDecoration: 'underline',fontSize:"14px" }}
          onClick={onClickTitleBtn}
        >
          {headerBtnText}
        </button>
      </div>
      {children}
    </div>
  );
};
