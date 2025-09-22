import React from 'react';
import './simulator-layout.scss';

interface BodyItem {
  title: string;
  description: string;
  image: JSX.Element;
}

interface SimulatorLayoutScreenProps {
  leftHeading: string;
  leftHeadingIcon: JSX.Element;
  leftBodyHeading: string;
  leftBodyItems: BodyItem[];
  noPadding?: boolean;
  rightHeading: string;
  rightBody: JSX.Element;
  showLeftSection?: boolean;
  showRightSectionHeader?: boolean;
}

export const SimulatorLayout: React.FC<SimulatorLayoutScreenProps> = ({
  leftHeading,
  leftHeadingIcon,
  leftBodyHeading,
  leftBodyItems,
  noPadding = false,
  rightHeading,
  rightBody,
  showLeftSection = true,
  showRightSectionHeader = true,
}) => {
  return (
    <div
      className={`simulator-layout primary-font-regular ${
        noPadding ? 'no-padding' : ''
      }`}
    >
      {showLeftSection && (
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
            <span className="simulator-layout-left-body-heading primary-font-bold">
              {leftBodyHeading}
            </span>
            <div className="simulator-layout-left-body-description">
              <div className="simulator-layout-left-body-description-items">
                {leftBodyItems?.map((item: BodyItem) => {
                  return (
                    <div className="body-description-item">
                      {item?.image}
                      <span className="body-description-item-heading primary-font-semibold">
                        {item?.title}
                      </span>
                      <span className="body-description-item-content primary-font-regular">
                        {item?.description}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      <div
        className={`simulator-layout-right ${noPadding ? 'no-padding' : ''}`}
      >
        {showRightSectionHeader && (
          <div className="simulator-layout-right-header">
            <span className="simulator-layout-right-header-text primary-font-semibold">
              {rightHeading}
            </span>
            <div className="simulator-layout-right-header-chip">
              Customer View
            </div>
          </div>
        )}
        <div className="simulator-layout-right-body">{rightBody}</div>
      </div>
    </div>
  );
};
