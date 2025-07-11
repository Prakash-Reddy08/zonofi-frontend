import React, { PropsWithChildren } from 'react';
import './backdrop.scss';

export const Backdrop: React.FC<PropsWithChildren<{ className?: string }>> = ({
  className = '',
  children,
}) => {
  return <div className={`gradient-backdrop ${className}`}>{children}</div>;
};
