import { isEmpty } from 'lodash';
import { MessageTagProps } from '@zonofi/chats-common';
import React from 'react';
import { theme } from '@zonofi/common';

export const MessageTag: React.FC<MessageTagProps> = ({ text }) => {
  if (isEmpty(text)) return null;
  return (
    <div className="message-tag">
      <span
        className="tag-text comms-font-size-small"
        style={theme.fontConfig.semiBold}
      >
        {text}
      </span>
    </div>
  );
};
