import React, { ReactNode, CSSProperties } from 'react';

interface ViewProps {
  flexDirection?: 'row' | 'column';
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export const View: React.FC<ViewProps> = ({
  flexDirection = 'column',
  children,
  className = '',
  style = {},
}) => {
  return (
    <div
      style={{ display: 'flex', flexDirection, ...style }}
      className={className}
    >
      {children}
    </div>
  );
};
