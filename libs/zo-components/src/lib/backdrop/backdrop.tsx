import React, { PropsWithChildren } from 'react';
import clsx from 'clsx';
import './backdrop.scss';

export const Backdrop: React.FC<PropsWithChildren<{ className?: string }>> = ({
  className,
  children,
}) => {
  return <div className={clsx('gradient-backdrop', className)}>{children}</div>;
};
