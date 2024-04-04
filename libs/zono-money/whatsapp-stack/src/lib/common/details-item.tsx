import { ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';

interface DetailsItemProps {
  heading: string;
  value: string;
  bold?: boolean;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  heading,
  value,
  bold = false,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="item">
      <div style={{ ...theme.fontConfig.regular, color: colors.gray.primary }}>
        {heading}
      </div>
      <div
        style={{
          ...(bold ? theme.fontConfig.semiBold : theme.fontConfig.regular),
          color: theme.text.primary,
        }}
      >
        {value}
      </div>
    </div>
  );
};
