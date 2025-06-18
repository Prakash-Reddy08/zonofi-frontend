import React from 'react';
import './divider.scss';
import { View } from '../../common';

interface DividerProps {
  dividerColor?: string;
  style?: React.CSSProperties;
}

export const Divider: React.FC<DividerProps> = ({
  dividerColor = '#dfe0e0',
  style,
}) => {
  return (
    <View
      className="divider-container"
      style={{ backgroundColor: dividerColor, ...style }}
    />
  );
};
