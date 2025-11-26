import React from 'react';
import './status-badge.scss';
import { Text } from '../../common';

interface StatusBadgeProps {
  status: string;
  style: {
    backgroundClass: string;
    textClass: string;
  };
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, style }) => {
  return (
    <div className={`status-badge ${style.backgroundClass}`}>
      <Text className={`status-text font-semibold ${style.textClass}`}>
        {status || ''}
      </Text>
    </div>
  );
};
