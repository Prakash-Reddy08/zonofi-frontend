import React, { useEffect, useMemo, useState } from 'react';
import { ChatActionType, MessageType } from '@zonofi/shared';
import {
  SchemeListMessage,
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatDrawerForCreateOrder } from './create-order/chat-drawer-create-order';

interface ChatActionOrdersDrawerProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

export const ChatActionOrdersDrawer: React.FC<ChatActionOrdersDrawerProps> = ({
  publishMessage,
}) => {
  const onCloseOrdersDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_ORDERS,
        suggestions: [],
        orderId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };
  const actionDrawer = useAppSelector(getChatActionDrawer);

  return (
    <ChatDrawerForCreateOrder
      isOpen={actionDrawer?.open}
      onCloseDrawer={() => onCloseOrdersDrawer()}
      publishMessage={publishMessage}
    />
  );
};
