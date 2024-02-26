import React, { useEffect, useMemo, useState } from 'react';
import { ActionDrawer, MessageType } from '@zonofi/shared';
import { SchemeListMessage } from '@zonofi/seller-rtk-store';
import { ChatDrawerForCreateOrder } from './chat-drawer-create-order';

interface ChatActionOrdersDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: () => void;
  publishMessage: (
    type: MessageType,
    data: SchemeListMessage[],
    text?: string
  ) => void;
}

export const ChatActionOrdersDrawer: React.FC<ChatActionOrdersDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
  publishMessage,
}) => {
  const onCloseOrdersDrawer = () => {
    onCloseDrawer();
  };

  return (
    <ChatDrawerForCreateOrder
      isOpen={actionDrawer?.open}
      onCloseDrawer={() => onCloseOrdersDrawer()}
    />
  );
};
