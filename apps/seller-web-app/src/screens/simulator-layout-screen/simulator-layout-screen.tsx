import React from 'react';
import './simulator-layout-screen.scss';

interface SimulatorLayoutScreenProps {
  leftHeading: string;
  leftHeadingIcon: JSX.Element;
  leftBodyHeading: string;
  leftBodyDescription: string;
  rightHeading: string;
  rightBody: JSX.Element;
}

export const SimulatorLayoutScreen: React.FC<SimulatorLayoutScreenProps> = ({
  leftHeading,
  leftHeadingIcon,
  leftBodyHeading,
  leftBodyDescription,
  rightHeading,
  rightBody,
}) => {
  return (
    <div className="simulator-layout-screen primary-font-regular">
      <div className="simulator-layout-screen-left">
        <div className="simulator-layout-screen-left-header">
          <span className="simulator-layout-screen-left-header-icon">
            {leftHeadingIcon}
          </span>
          <span className="simulator-layout-screen-left-header-text primary-font-semibold">
            {leftHeading}
          </span>
        </div>
        <div className="simulator-layout-screen-left-seperator" />
        <div className="simulator-layout-screen-left-body">
          <span className="simulator-layout-screen-left-body-heading primary-font-semibold">
            {leftBodyHeading}
          </span>
          <span className="simulator-layout-screen-left-body-description primary-font-regular">
            {leftBodyDescription}
          </span>
        </div>
      </div>
      <div className="simulator-layout-screen-right">
        <div className="simulator-layout-screen-right-header">
          <span className="simulator-layout-screen-right-header-text primary-font-semibold">
            {rightHeading}
          </span>
          <div className="simulator-layout-screen-right-header-chip">
            Customer View
          </div>
        </div>
        <div className="simulator-layout-screen-right-body">{rightBody}</div>
      </div>
    </div>
  );
};
