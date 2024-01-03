import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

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
      {currentChannel.type !== 'principal' && (
        <MessageInput senderInfo={true} />
      )}
    </Chat>
  );
};
