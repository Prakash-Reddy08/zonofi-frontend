import { SHARED_SVGS } from '@zonofi/shared';
import { ZoSwitch } from '@zonofi/zo-components';
import React from 'react';

interface TaskItemProps {
  className?: string;
  title: string;
  titleOff?: string;
  description: string;
  descriptionOff?: string;
  state: boolean;
  toggleState: () => void;
  showEnableDescription?: boolean;
  extraInfo?: string;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  className,
  title,
  titleOff,
  description,
  descriptionOff,
  state,
  toggleState,
  showEnableDescription = false,
  extraInfo,
}) => {
  const parts = (description || '')?.split(/(_.*?_)/g) || [];
  const partsOff = (descriptionOff || '')?.split(/(_.*?_)/g) || [];
  return (
    <div className={`agent-settings-item ${className}`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {showEnableDescription && (
          <div
            className="primary-font-semibold seller-font-size-sub-heading"
            style={{ paddingBottom: '20px' }}
          >
            Enable/Disable All Bot Replies
            <div
              className="primary-font-regular seller-font-size-medium"
              style={{ color: '#595959' }}
            >
              Use this toggle to turn automated replies from the AI Agent ON or
              OFF for all customers.
            </div>
          </div>
        )}

        {titleOff && (
          <div className="agent-settings-content">
            <div className="primary-font-semibold seller-font-size-sub-heading">
              {titleOff || ''}
            </div>
            <div
              className="primary-font-regular seller-font-size-medium"
              style={{ color: '#595959' }}
            >
              {partsOff.map((part, index) =>
                part.startsWith('_') && part.endsWith('_') ? (
                  <span key={index} className="agent-settings-item-itatic">
                    {part.slice(1, -1)}
                  </span>
                ) : (
                  <span key={index}>{part}</span>
                )
              )}
            </div>
          </div>
        )}
        <div className="agent-settings-content">
          <div className="primary-font-semibold seller-font-size-sub-heading">
            {title}
          </div>
          <div
            className="primary-font-regular seller-font-size-medium"
            style={{ color: '#595959' }}
          >
            {parts.map((part, index) =>
              part.startsWith('_') && part.endsWith('_') ? (
                <span key={index} className="agent-settings-item-itatic">
                  {part.slice(1, -1)}
                </span>
              ) : (
                <span key={index}>{part}</span>
              )
            )}
          </div>
          {extraInfo && (
            <div className="agent-settings-content-extra-info">
              <img
                src={SHARED_SVGS.InfoIconBlack}
                alt="infoIcon"
                width={24}
                height={24}
              />
              <span className="agent-settings-content-extra-info-text primary-font-regular">
                {extraInfo}
              </span>
            </div>
          )}
        </div>
      </div>
      <ZoSwitch checked={state} onClick={toggleState} color="#2ABB7F" />
    </div>
  );
};
