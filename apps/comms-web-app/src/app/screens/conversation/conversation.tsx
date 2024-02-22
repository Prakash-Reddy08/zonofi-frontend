import React, { useMemo, useState } from 'react';
import {
  Chat,
  ChatActionDrawer,
  ChatHeader,
  MessageInput,
  MessageList,
  ThreadFooter,
} from '@zonofi/communication-chats-stack';
import {
  ActionDrawer,
  ChannelDetailsTabs,
  ChannelTypeEnum,
  ChatActionType,
} from '@zonofi/shared';
import _ from 'lodash';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

interface ConversationProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
  addCustomerModal?: () => void;
}

export const Conversation: React.FC<ConversationProps> = ({
  openDetailsDrawer,
  addCustomerModal,
}) => {
  const [actionDrawer, setActionDrawer] = useState<ActionDrawer>({
    open: false,
    type: ChatActionType.SEND_PRICES,
  });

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

  const openActionDrawer = (type: ChatActionType) => {
    setActionDrawer({
      open: true,
      type: type,
    });
  };

  const closeActionDrawer = () =>
    setActionDrawer({
      open: false,
      type: ChatActionType.SEND_PRICES,
    });

  return (
    <Chat theme="light" currentChannel={currentChannelId}>
      {!_.isEmpty(currentChannelId) && (
        <ChatHeader openDetailsDrawer={openDetailsDrawer} />
      )}
      <MessageList fetchMessages={25} addCustomerModal={addCustomerModal} />
      <MessageInput hidden={!canType} openActionDrawer={openActionDrawer} />
      {isClosedThread && <ThreadFooter />}
      <ChatActionDrawer
        actionDrawer={actionDrawer}
        onCloseDrawer={closeActionDrawer}
      />
    </Chat>
  );
};
