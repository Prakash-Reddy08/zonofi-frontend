import React from 'react';
import './gradient-text.css';

/* eslint-disable-next-line */
export interface GradientTextProps {
  text: string | undefined;
  colors: string[]
  size: number
}

export const GradientText: React.FC<GradientTextProps> = ({ text,colors,size }) => {
  return <div className="gradient-text" style={{
    background: `linear-gradient(90deg, ${colors.join()})`,
    fontSize: `${size}px`
  }}>{text}</div>;
};

export default GradientText;
