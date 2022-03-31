import React from 'react';
import './blur.css';

/* eslint-disable-next-line */
export interface BlurProps {
  children: React.ReactNode;
}

export const Blur: React.FC<BlurProps> = ({ children }) => {
  return <div className="blur">{children}</div>;
};

export default Blur;
