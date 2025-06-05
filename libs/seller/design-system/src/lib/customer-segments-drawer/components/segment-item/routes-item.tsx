import React, { useState } from 'react';
import './segment-item.scss';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/commerce-design-system';

interface RoutesItemProps {
  text: string;
  badge: number;
  isExpanded: boolean;
  toggleExpand: () => void;
}
export const RoutesItem: React.FC<RoutesItemProps> = ({
  text,
  badge,
  isExpanded,
  toggleExpand,
}) => {
  return (
    <div
      className={`segment-toggle ${isExpanded ? 'expanded' : ''}`}
      onClick={toggleExpand}
    >
      <span className={`caret ${isExpanded ? 'open' : ''}`}>
        <Icon type="antdesign" name="caretright" size={12} color="#000" />
      </span>
      <span className="segment-label routes">
        <SVGS.FolderIcon />
        {text}
        {badge > 0 && <span className="badge">{badge}</span>}
      </span>
    </div>
  );
};
