import React, { useState } from 'react';
import './segment-item.scss';
import Icon from 'react-native-easy-icon';
interface SegmentItemProps {
  text: string;
  badge: number;
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}
export const SegmentItem: React.FC<SegmentItemProps> = ({
  text,
  badge,
  isExpanded,
  setIsExpanded,
}) => {
  return (
    <div
      className={`segment-toggle ${isExpanded ? 'expanded' : ''}`}
      onClick={() => setIsExpanded((prev) => !prev)}
    >
      <span className={`caret ${isExpanded ? 'open' : ''}`}>
        <Icon type="antdesign" name="caretright" size={12} color="#000" />
      </span>
      <span className="segment-label">
        {text}
        {badge > 0 && <span className="badge">{badge}</span>}
      </span>
    </div>
  );
};
