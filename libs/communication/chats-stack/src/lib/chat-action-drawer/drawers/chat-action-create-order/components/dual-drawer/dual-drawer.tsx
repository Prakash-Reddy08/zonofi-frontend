import React from 'react';
import './dual-drawer.scss';

interface DualDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  width?: string;
  haveSecondaryDrawer?: boolean;
  PrimaryDrawerComponent?: React.ReactNode;
  SecondaryDrawerComponent?: React.ReactNode;
  SecondaryDrawerToggle?: React.ReactNode;
  secondaryDrawerToggleClick?: () => void;
  isSecondaryDrawerOpen?: boolean;
  primaryDrawerWidth?: string;
  secondaryDrawerWidth?: string;
}

export const DualDrawer: React.FC<DualDrawerProps> = ({
  isOpen,
  onClose,
  SecondaryDrawerToggle,
  SecondaryDrawerComponent,
  haveSecondaryDrawer,
  PrimaryDrawerComponent,
  isSecondaryDrawerOpen,
  secondaryDrawerWidth,
  primaryDrawerWidth,
  width = '250px',
}) => {
  return (
    isOpen && (
      <div className="dual-drawer">
        {
          <div className="dual-drawer-overlay" onClick={onClose}>
            {/* overlay */}
          </div>
        }
        <div className="dual-drawer-body" style={{ width: width }}>
          {haveSecondaryDrawer && (
            <div className="dual-drawer-body-secondary-drawer-toggle">
              {SecondaryDrawerToggle}
            </div>
          )}
          {isSecondaryDrawerOpen && (
            <div
              className="dual-drawer-body-secondary-drawer"
              style={{ width: secondaryDrawerWidth }}
            >
              {SecondaryDrawerComponent && SecondaryDrawerComponent}
            </div>
          )}
          <div
            className="dual-drawer-body-primary-drawer"
            style={{ width: primaryDrawerWidth }}
          >
            {PrimaryDrawerComponent && PrimaryDrawerComponent}
          </div>
        </div>
      </div>
    )
  );
};
