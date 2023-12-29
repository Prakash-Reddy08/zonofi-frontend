import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';

interface ConversationProps {
  addCustomerModal: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  addCustomerModal,
}) => {
  const currentChannelId = useAppSelector(getCurrentChannelId);
  return (
    <Chat
      theme="light"
      currentChannel={currentChannelId}
      channels={[currentChannelId]}
    >
      <ChatHeader />
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <TypingIndicator />
      <MessageInput />
    </Chat>
  );
};
