import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';
import { getCurrentChannel, getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';

interface ConversationProps {
  addCustomerModal: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  addCustomerModal,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  return (
    <Chat
      theme="light"
      currentChannel={currentChannel?.id}
      channels={[currentChannel?.id]}
    >
      <ChatHeader />
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <TypingIndicator />
      <MessageInput disabled={currentChannel.type === 'principal'} />
    </Chat>
  );
};
