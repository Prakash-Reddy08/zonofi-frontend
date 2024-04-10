import React from 'react';
import './zoey-page-container.scss';

interface ZoeyPageContainerProps {
  children: React.ReactNode | React.ReactNode[];
}

export const ZoeyPageContainer: React.FC<ZoeyPageContainerProps> = ({
  children,
}) => {
  return <div className="zoey-page-container">{children}</div>;
};
