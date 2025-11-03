import { ChatSVGS, MESSAGE_BANNER_DATA } from '@zonofi/simulator-chats-common';
import { BannerTypeKeys, displayDateTime } from '@zonofi/simulator-common';
import React from 'react';

interface BannerProps {
  type: BannerTypeKeys;
  timetoken: string;
}

export const Banner: React.FC<BannerProps> = ({ type, timetoken }) => {
  const {
    displayText = '',
    icon = '',
    color = 'transparent',
  } = MESSAGE_BANNER_DATA[type] || {};
  const Icon = ChatSVGS[icon];
  return (
    <div
      className="banner tertiary-font-regular"
      style={{ backgroundColor: color }}
    >
      <Icon />
      <div className="comms-font-size-regular">{displayText}</div>
      <div className="comms-font-size-small">
        {displayDateTime(timetoken?.toString() || '')}
      </div>
    </div>
  );
};
