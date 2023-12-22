import React from 'react';
import {
  Chat,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';

export const Conversation: React.FC = () => {
  return (
    <Chat
      theme="light"
      currentChannel="9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd"
      channels={['9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd']}
    >
      <MessageList fetchMessages={25} />
      <TypingIndicator />
      <MessageInput />
    </Chat>
  );
};
