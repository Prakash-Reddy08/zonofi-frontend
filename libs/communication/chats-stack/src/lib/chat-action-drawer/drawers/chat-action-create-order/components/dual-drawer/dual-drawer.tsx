import React from 'react';
import './dual-drawer.scss';

interface DualDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  width?: string;
  haveSecondaryDrawer?: boolean;
  primaryDrawerComponent?: React.ReactNode;
  secondaryDrawerComponent?: React.ReactNode;
  secondaryDrawerToggle?: React.ReactNode;
  secondaryDrawerToggleClick?: () => void;
  isSecondaryDrawerOpen?: boolean;
  primaryDrawerWidth?: string;
  secondaryDrawerWidth?: string;
}

export const DualDrawer: React.FC<DualDrawerProps> = ({
  isOpen,
  onClose,
  secondaryDrawerToggle,
  secondaryDrawerComponent,
  haveSecondaryDrawer,
  primaryDrawerComponent,
  isSecondaryDrawerOpen,
  secondaryDrawerWidth,
  primaryDrawerWidth,
  width = '250px',
}) => {
  return (
    isOpen && (
      <div className="dual-drawer" onClick={onClose}>
        <div className="dual-drawer-overlay" />
        <div className="dual-drawer-body" style={{ width: width }}>
          {haveSecondaryDrawer && (
            <div
              className="dual-drawer-body-secondary-drawer-toggle"
              onClick={(e) => e.stopPropagation()}
            >
              {secondaryDrawerToggle}
            </div>
          )}
          {isSecondaryDrawerOpen && (
            <div
              className="dual-drawer-body-secondary-drawer"
              style={{ width: secondaryDrawerWidth }}
              onClick={(e) => e.stopPropagation()}
            >
              {secondaryDrawerComponent && secondaryDrawerComponent}
            </div>
          )}
          <div
            className="dual-drawer-body-primary-drawer"
            style={{ width: primaryDrawerWidth }}
            onClick={(e) => e.stopPropagation()}
          >
            {primaryDrawerComponent && primaryDrawerComponent}
          </div>
        </div>
      </div>
    )
  );
};
