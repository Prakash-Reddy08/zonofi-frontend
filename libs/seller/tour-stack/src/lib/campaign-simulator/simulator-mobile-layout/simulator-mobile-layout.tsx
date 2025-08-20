import React, { PropsWithChildren } from 'react';
import './simulator-mobile-layout.scss';

export const SimulatorMobileLayout: React.FC<PropsWithChildren> = ({
  children,
}) => {
  return (
    <div className="simulator-mobile-layout">
      <div className="simulator-mobile-layout-border1">
        <div className="simulator-mobile-layout-border2">
          <div className="simulator-mobile-layout-container">{children}</div>
        </div>
      </div>
    </div>
  );
};
