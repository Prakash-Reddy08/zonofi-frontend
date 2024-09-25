import { theme } from '@zonofi/common';
import React from 'react';
import {
  ChatSVGS,
  UnreadCountBubbleProps,
  chatStyles,
} from '@zonofi/chats-common';
import { Pressable } from 'react-native';
import { Text } from '../text';
import { msgListStyles } from './styles';

export const UnreadCountBubble: React.FC<UnreadCountBubbleProps> = ({
  unreadMessages,
  scrollToBottom,
}) => {
  if (unreadMessages === 0) return null;
  return (
    <Pressable style={msgListStyles.unread} onPress={scrollToBottom}>
      <Text
        style={[
          chatStyles.fontRegular12,
          { color: theme.chat.unreadCount.text },
        ]}
      >
        {unreadMessages} new message{unreadMessages > 1 ? 's' : ''}
      </Text>
      <ChatSVGS.ArrowDown color={theme.chat.unreadCount.text} />
    </Pressable>
  );
};
