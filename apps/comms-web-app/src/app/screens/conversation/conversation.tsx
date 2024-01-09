import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import emojiData from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import { usePubNub } from 'pubnub-react';

interface ConversationProps {
  addCustomerModal: () => void;
  openDetailsDrawer: () => void;
  setDetailsDrawerSelectedTab: (val: 'about' | 'members') => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  addCustomerModal,
  openDetailsDrawer,
  setDetailsDrawerSelectedTab,
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  return (
    <Chat
      theme="light"
      currentChannel={currentChannel?.id}
      channels={[currentChannel?.id]}
    >
      <ChatHeader
        setDetailsDrawerSelectedTab={setDetailsDrawerSelectedTab}
        openDetailsDrawer={openDetailsDrawer}
      />
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <TypingIndicator />
      {!['principal', 'app']?.includes(currentChannel?.type) && (
        <MessageInput
          senderInfo={true}
          emojiPicker={<Picker data={emojiData} />}
        />
      )}
    </Chat>
  );
};
