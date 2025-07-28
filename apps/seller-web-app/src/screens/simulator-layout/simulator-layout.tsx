import React from 'react';
import './simulator-layout.scss';

interface SimulatorLayoutScreenProps {
  leftHeading: string;
  leftHeadingIcon: JSX.Element;
  leftBodyHeading: string;
  leftBodyDescription: string | string[];
  rightHeading: string;
  rightBody: JSX.Element;
}

export const SimulatorLayout: React.FC<SimulatorLayoutScreenProps> = ({
  leftHeading,
  leftHeadingIcon,
  leftBodyHeading,
  leftBodyDescription,
  rightHeading,
  rightBody,
}) => {
  return (
    <div className="simulator-layout primary-font-regular">
      <div className="simulator-layout-left">
        <div className="simulator-layout-left-header">
          <span className="simulator-layout-left-header-icon">
            {leftHeadingIcon}
          </span>
          <span className="simulator-layout-left-header-text primary-font-semibold">
            {leftHeading}
          </span>
        </div>
        <div className="simulator-layout-left-seperator" />
        <div className="simulator-layout-left-body">
          <span className="simulator-layout-left-body-heading primary-font-semibold">
            {leftBodyHeading}
          </span>
          {typeof leftBodyDescription === 'string' ? (
            <span className="simulator-layout-left-body-description primary-font-regular">
              {leftBodyDescription}
            </span>
          ) : (
            <div className="simulator-layout-left-body-description primary-font-regular">
              <ul>
                {leftBodyDescription?.map((item) => {
                  return <li>{item}</li>;
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="simulator-layout-right">
        <div className="simulator-layout-right-header">
          <span className="simulator-layout-right-header-text primary-font-semibold">
            {rightHeading}
          </span>
          <div className="simulator-layout-right-header-chip">
            Customer View
          </div>
        </div>
        <div className="simulator-layout-right-body">{rightBody}</div>
      </div>
    </div>
  );
};
