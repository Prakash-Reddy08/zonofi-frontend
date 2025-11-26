import { isEmpty } from 'lodash';
import { MessageLabelProps } from '@zonofi/simulator-chats-common';
import React from 'react';
import { theme } from '@zonofi/simulator-common';
import { getChatWidgetTheme, useAppSelector } from '@zonofi/simulator-store';

export const MessageLabel: React.FC<MessageLabelProps> = ({ text }) => {
  const chatWidgetTheme = useAppSelector(getChatWidgetTheme);
  if (isEmpty(text)) return null;
  return (
    <div className="message-tag">
      <span
        className="tag-text comms-font-size-small"
        style={{
          ...theme.fontConfig.semiBold,
          color: chatWidgetTheme?.colors?.senderTextColor,
        }}
      >
        {text}
      </span>
    </div>
  );
};
