import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
} from '@zonofi/communication-chats-stack';
import { ChannelDetailsTabs } from '@zonofi/shared';
import _ from 'lodash';

interface ConversationProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
  addCustomerModal?: () => void;
  isThread?: boolean;
  currentChannelId: string;
  canType: boolean;
}

export const Conversation: React.FC<ConversationProps> = ({
  canType,
  currentChannelId,
  openDetailsDrawer,
  addCustomerModal,
  isThread,
}) => {
  return (
    <Chat theme="light" currentChannel={currentChannelId}>
      {!_.isEmpty(currentChannelId) && (
        <ChatHeader openDetailsDrawer={openDetailsDrawer} isThread={isThread} />
      )}
      <MessageList
        fetchMessages={25}
        addCustomerModal={addCustomerModal}
        isThread={isThread}
        channel={currentChannelId}
      />
      {currentChannelId && (
        <MessageInput
          hidden={currentChannelId && !canType}
          isThread={isThread}
        />
      )}
    </Chat>
  );
};
