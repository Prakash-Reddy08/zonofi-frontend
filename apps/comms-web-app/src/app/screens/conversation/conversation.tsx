import React, { useMemo } from 'react';
import {
  Chat,
  ChatHeader,
  MessageInput,
  MessageList,
  ThreadFooter,
} from '@zonofi/communication-chats-stack';
import { ChannelDetailsTabs } from '@zonofi/shared';
import _ from 'lodash';
import {
  ChannelTypeEnum,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface ConversationProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
  addCustomerModal?: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  openDetailsDrawer,
  addCustomerModal,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const { id: currentChannelId, type, isActive } = channel || {};
  const isClosedThread = type === ChannelTypeEnum.THREAD && !isActive;

  const canType = useMemo(
    () =>
      !_.isEmpty(currentChannelId) &&
      !isClosedThread &&
      !([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [currentChannelId, isActive, type]
  );

  return (
    <Chat theme="light" currentChannel={currentChannelId}>
      {!_.isEmpty(currentChannelId) && (
        <ChatHeader openDetailsDrawer={openDetailsDrawer} />
      )}
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <MessageInput hidden={!canType} />
      {isClosedThread && <ThreadFooter />}
    </Chat>
  );
};
