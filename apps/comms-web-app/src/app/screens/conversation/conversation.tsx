import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';

interface ConversationProps {
  addCustomerModal: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  addCustomerModal,
}) => {
  return (
    <Chat
      theme="light"
      currentChannel="9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd"
      channels={['9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd']}
    >
      <ChatHeader channel="9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd" />
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <TypingIndicator />
      <MessageInput />
    </Chat>
  );
};
