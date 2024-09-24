import React from 'react';
import { ChannelUpdateMessageProps } from '@zonofi/chats-common';
import './channel-update-message.scss';
import { theme } from '@zonofi/common';

export const ChannelUpdateMessage: React.FC<ChannelUpdateMessageProps> = ({
  text,
  updateTime,
}) => {
  return (
    <div className="channel-update-message">
      <div className="channel-update-message-divider" />
      <div
        className="channel-update-message-main comms-font-size-small"
        style={theme.fontConfig.regular}
      >
        <span>{text}</span>
        <span>{' at '}</span>
        <span>{updateTime}</span>
      </div>
      <div className="channel-update-message-divider" />
    </div>
  );
};
