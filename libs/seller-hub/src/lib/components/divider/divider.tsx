import React, { CSSProperties } from 'react';
import './divider.scss';
import { View } from '../../common';
import { DividerColorVariant } from '../../constants';

interface DividerProps {
  colorVariant?: DividerColorVariant | CSSProperties['color'];
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  colorVariant = DividerColorVariant.DEFAULT,
  className = '',
}) => {
  return (
    <View className={`divider-container ${colorVariant} ${className}`.trim()} />
  );
};
