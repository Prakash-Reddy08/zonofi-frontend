import React from 'react';
import './simulator-layout.scss';
import { dispatch, updateInfoModal } from '@zonofi/seller-rtk-store';
import { InfoModalEnum } from '@zonofi/seller-rtk-store';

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
  rightHeading: string;
  rightBody: JSX.Element;
}

export const SimulatorLayout: React.FC<SimulatorLayoutScreenProps> = ({
  leftHeading,
  leftHeadingIcon,
  leftBodyHeading,
  leftBodyItems,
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
      <div className="simulator-layout-right">
        <div className="simulator-layout-right-header">
          <span className="simulator-layout-right-header-text primary-font-semibold">
            {rightHeading}{' '}
            <button
              onClick={(e) => {
                e.preventDefault();
                dispatch(updateInfoModal(InfoModalEnum.ZO_SYNC_INFO_MODAL));
              }}
              style={{
                background: '#32A7E8',
                color: '#ffffff',
                fontSize: '14px',
                lineHeight: '20px',
                borderRadius: '4px',
                padding: '4px 6px',
                boxSizing: 'border-box',
              }}
            >
              Open ZoSync Info Modal
            </button>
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
