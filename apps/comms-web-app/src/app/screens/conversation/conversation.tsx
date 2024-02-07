import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
} from '@zonofi/communication-chats-stack';
import { ChannelDetailsTabs } from '@zonofi/shared';
import _ from 'lodash';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';

interface ConversationProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
  addCustomerModal?: () => void;
  canType: boolean;
}

export const Conversation: React.FC<ConversationProps> = ({
  canType,
  openDetailsDrawer,
  addCustomerModal,
}) => {
  const currentChannelId = useAppSelector(getCurrentChannelId);
  return (
    <Chat theme="light" currentChannel={currentChannelId}>
      {!_.isEmpty(currentChannelId) && (
        <ChatHeader openDetailsDrawer={openDetailsDrawer} />
      )}
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <MessageInput hidden={!canType || _.isEmpty(currentChannelId)} />
    </Chat>
  );
};
