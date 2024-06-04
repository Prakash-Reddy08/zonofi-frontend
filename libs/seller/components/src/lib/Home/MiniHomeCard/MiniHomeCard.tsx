import React, { ReactElement, ReactNode, useContext } from 'react';
import './MiniHomeCard.scss';
import { ThemeContext } from '@zonofi/shared';

export const MiniHomeCard: React.FC<{
  children: ReactNode | ReactElement;
}> = ({ children }) => {
  const { theme } = useContext(ThemeContext);

  return <div className="mini-home-card">{children}</div>;
};
