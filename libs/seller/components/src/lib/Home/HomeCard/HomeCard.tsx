import React, { ReactElement, ReactNode, useContext } from 'react';
import './HomeCard.scss';
import { ThemeContext } from '@zonofi/shared';

export const HomeCard: React.FC<{
  children: ReactNode | ReactElement;
  title: string;
}> = ({ children, title }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="home-card">
      <div className="home-card-header">
        <span
          className="home-card-title"
          style={{ ...theme.fontConfig.semiBold }}
        >
          {title}
        </span>
      </div>
      {children}
    </div>
  );
};
