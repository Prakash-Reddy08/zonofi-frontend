import React from 'react';
import { ChannelUpdateMessageProps } from '../../common';

export const ChannelUpdateMessage: React.FC<ChannelUpdateMessageProps> = ({
  text,
  updateTime,
}) => {
  return (
    <div>
      {text}
      {' ----- '}
      {updateTime}
    </div>
  );
};
