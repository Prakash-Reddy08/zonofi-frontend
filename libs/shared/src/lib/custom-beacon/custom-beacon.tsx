import React from 'react';
import './custom-beacon.scss';

export const CustomBeacon: React.FC<{
  color?: string;
  style?: React.CSSProperties;
}> = ({ color, style }) => {
  return <div className="custom-beacon" style={{ color: color, ...style }} />;
};
