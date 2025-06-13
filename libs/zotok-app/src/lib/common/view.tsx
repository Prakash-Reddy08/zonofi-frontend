import React, { ReactNode } from 'react';

interface ViewProps {
  flexDirection?: 'row' | 'column';
  children?: ReactNode;
  className?: string;
}

export const View: React.FC<ViewProps> = ({
  flexDirection = 'column',
  children,
  className = '',
}) => {
  return (
    <div
      style={{ display: 'flex', flexDirection: flexDirection }}
      className={className}
    >
      {children}
    </div>
  );
};
