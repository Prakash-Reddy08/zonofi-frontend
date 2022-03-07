import React from 'react';
import './gradient-text.css';

/* eslint-disable-next-line */
export interface GradientTextProps {
  text: string | undefined;
}

export const GradientText: React.FC<GradientTextProps> = ({ text }) => {
  return <div className="gradient-text">{text}</div>;
};

export default GradientText;
