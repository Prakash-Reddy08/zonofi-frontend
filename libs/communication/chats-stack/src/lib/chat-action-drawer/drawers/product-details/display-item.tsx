import { ThemeContext } from '@zonofi/shared';
import React from 'react';

interface DisplayItemProps {
  header: string;
  value: string;
}

export const DisplayItem: React.FC<DisplayItemProps> = ({ header, value }) => {
  const { theme } = React.useContext(ThemeContext);

  return (
    <div className="item">
      <div
        className="item-header"
        style={{ color: '#676769', ...theme.fontConfig.regular }}
      >
        {header}
      </div>
      <div
        className="item-value"
        style={{ color: theme.text.primary, ...theme.fontConfig.regular }}
      >
        {value}
      </div>
    </div>
  );
};
