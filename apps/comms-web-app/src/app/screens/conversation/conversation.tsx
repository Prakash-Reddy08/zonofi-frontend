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
  ChannelDetailsTabs,
  ChannelTypeEnum,
  ChatActionType,
} from '@zonofi/shared';
import _ from 'lodash';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

interface ActionDrawer {
  open: boolean;
  type: ChatActionType;
  subHeading: string | any;
}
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
    subHeading: '',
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

  const openActionDrawer = (type: ChatActionType, subHeading: string | any) => {
    setActionDrawer({
      open: true,
      type: type,
      subHeading: subHeading,
    });
  };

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
        onCloseDrawer={() =>
          setActionDrawer({
            open: false,
            type: ChatActionType.SEND_PRICES,
            subHeading: '',
          })
        }
      />
    </Chat>
  );
};
