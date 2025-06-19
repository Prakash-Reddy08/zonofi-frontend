import React, { ReactNode, CSSProperties } from 'react';

interface ViewProps {
  flexDirection?: 'row' | 'column';
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  onPress?: () => void;
}

export const View: React.FC<ViewProps> = ({
  flexDirection = 'column',
  children,
  className = '',
  style = {},
  onPress,
}) => {
  return (
    <div
      style={{ display: 'flex', flexDirection, ...style }}
      className={className}
      onClick={onPress}
    >
      {children}
    </div>
  );
};
