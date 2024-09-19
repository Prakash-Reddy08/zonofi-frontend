import React, { useContext } from 'react';
import { ChannelUpdateMessageProps } from '../../common';
import { ThemeContext } from '@zonofi/shared';
import './channel-update-message.scss';

export const ChannelUpdateMessage: React.FC<ChannelUpdateMessageProps> = ({
  text,
  updateTime,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="channel-update-message">
      <div className="channel-update-message-divider" />
      <div
        className="channel-update-message-main comms-font-size-small"
        style={theme?.fontConfig?.regular}
      >
        <span>{text}</span>
        <span>{' at '}</span>
        <span>{updateTime}</span>
      </div>
      <div className="channel-update-message-divider" />
    </div>
  );
};
