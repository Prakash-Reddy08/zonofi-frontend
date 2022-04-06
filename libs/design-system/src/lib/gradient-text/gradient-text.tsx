import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import './gradient-text.css';

/* eslint-disable-next-line */
export interface GradientTextProps {
  text: string | undefined;
  size?:number;
  style?:StyleProp<TextStyle>;
}

export const GradientText: React.FC<GradientTextProps> = ({ text,size,style }) => {
  return <div className="gradient-text">{text}</div>;
};

export default GradientText;
