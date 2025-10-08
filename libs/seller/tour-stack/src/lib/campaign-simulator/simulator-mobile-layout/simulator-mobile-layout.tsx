import React, { PropsWithChildren } from 'react';
import './simulator-mobile-layout.scss';

interface SimulatorMobileLayoutProps extends PropsWithChildren {
  fullScreen?: boolean;
  noFrame?: boolean;
}

export const SimulatorMobileLayout: React.FC<SimulatorMobileLayoutProps> = ({
  children,
  fullScreen = false,
  noFrame = false,
}) => {
  return (
    <div
      className={`simulator-mobile-layout ${noFrame ? 'no-frame' : ''} ${
        fullScreen ? 'full-screen' : ''
      }`}
    >
      <div
        className={`simulator-mobile-layout-border1 ${
          noFrame ? 'no-frame' : ''
        }`}
      >
        <div
          className={`simulator-mobile-layout-border2 ${
            noFrame ? 'no-frame' : ''
          }`}
        >
          <div
            className={`simulator-mobile-layout-container ${
              noFrame ? 'no-frame' : ''
            }`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
