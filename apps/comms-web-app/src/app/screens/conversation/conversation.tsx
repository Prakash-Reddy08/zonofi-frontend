import React, { useMemo } from 'react';
import {
  Chat,
  ChatActionDrawer,
  MessageInput,
  MessageList,
  ThreadFooter,
} from '@zonofi/communication-chats-stack';
import _ from 'lodash';
import {
  getCurrentChannel,
  useAppSelector,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import { ChatHeader } from '@zonofi/chats';

interface ConversationProps {
  setDetailsDrawer: (val: boolean) => void;
  addCustomerModal?: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  setDetailsDrawer,
  addCustomerModal,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const { id: currentChannelId, type, isActive } = channel || {};
  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  const isClosedThread = threadTypes.includes(type) && !isActive;

  const canType = useMemo(
    () =>
      !_.isEmpty(currentChannelId) &&
      !isClosedThread &&
      !([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [currentChannelId, isClosedThread, type]
  );

  return (
    <Chat>
      {!_.isEmpty(currentChannelId) && (
        <ChatHeader onOpenDetails={() => setDetailsDrawer(true)} />
      )}
      <MessageList addCustomerModal={addCustomerModal} />
      <MessageInput hidden={!canType} />
      {isClosedThread && <ThreadFooter />}
      <ChatActionDrawer />
    </Chat>
  );
};
