import { ThemeContext } from '@zonofi/shared';
import React, { useContext, CSSProperties } from 'react';
import './custom-footer.scss';

/* eslint-disable-next-line */
export interface CustomFooterProps {
  left: JSX.Element;
  right: JSX.Element;
  top?: string | number;
  bgColor?: string;
}

export const CustomFooter: React.FC<CustomFooterProps> = ({
  left,
  right,
  top,
  bgColor,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const containerStyle: CSSProperties = {
    top: top ? (typeof top === 'number' ? `${top}px` : top) : undefined,
  };

  const footerStyle: CSSProperties = {
    backgroundColor: bgColor ?? theme.feed.background,
  };

  return (
    <div className="custom-footer-container" style={containerStyle}>
      <div className="custom-footer" style={footerStyle}>
        <div className="custom-footer-left">{left}</div>
        <div className="custom-footer-right">{right}</div>
      </div>
    </div>
  );
};

export default CustomFooter;
