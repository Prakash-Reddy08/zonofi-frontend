import React from 'react';
import './simulator-mobile-layout.scss';

interface SimulatorMobileLayoutProps {
  children: React.ReactNode | React.ReactNode[];
}

export const SimulatorMobileLayout: React.FC<SimulatorMobileLayoutProps> = ({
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
