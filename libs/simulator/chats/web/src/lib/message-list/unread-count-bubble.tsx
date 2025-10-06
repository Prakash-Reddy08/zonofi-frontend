import { theme } from '@zonofi/simulator-common';
import React from 'react';
import {
  ChatSVGS,
  UnreadCountBubbleProps,
  chatStyles,
} from '@zonofi/simulator-chats-common';

export const UnreadCountBubble: React.FC<UnreadCountBubbleProps> = ({
  unreadMessages,
  scrollToBottom = () => {},
}) => {
  const unreadCountTheme = theme.chat.unreadCount;
  if (unreadMessages === 0) return null;
  return (
    <div
      className="pn-msg-list__unread"
      onClick={scrollToBottom}
      style={{
        ...chatStyles.fontRegular12,
        background: unreadCountTheme.background,
        color: unreadCountTheme.text,
      }}
    >
      {unreadMessages} new message{unreadMessages > 1 ? 's' : ''}
      <ChatSVGS.ArrowDown />
    </div>
  );
};
