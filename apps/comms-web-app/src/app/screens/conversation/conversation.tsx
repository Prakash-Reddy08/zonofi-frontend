import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
} from '@zonofi/communication-chats-stack';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChannelDetailsTabs } from '@zonofi/shared';
import _ from 'lodash';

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
    <Chat theme="light">
      {!_.isEmpty(currentChannel?.id) && (
        <ChatHeader openDetailsDrawer={openDetailsDrawer} />
      )}
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      {!_.isEmpty(currentChannel?.id) &&
        !['principal', 'app']?.includes(currentChannel?.type) && (
          <MessageInput />
        )}
    </Chat>
  );
};
