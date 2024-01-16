import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';
import {
  dispatch,
  getCurrentChannel,
  getUserData,
  upsertChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChannelDetailsTabs } from '@zonofi/shared';
import { usePubNub } from 'pubnub-react';

interface ConversationProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
  addCustomerModal: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  addCustomerModal,
  openDetailsDrawer,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  return (
    <Chat
      theme="light"
      currentChannel={currentChannel?.id}
      channels={[currentChannel?.id]}
    >
      <ChatHeader openDetailsDrawer={openDetailsDrawer} />
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <TypingIndicator />
      {!['principal', 'app']?.includes(currentChannel?.type) && (
        <MessageInput senderInfo={true} />
      )}
    </Chat>
  );
};
