import React from 'react';
import { ActionDrawer, ChatActionType, MessageType } from '@zonofi/shared';
import { ChatActionPricesDrawer } from './drawers/chat-action-prices-drawer';
import { ChatActionSchemesDrawer } from './drawers/chat-action-schemes-drawer';
import { ChatActionInvoicesDrawer } from './drawers/chat-action-invoices-drawer';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/comms-helpers';
import {
  MessagePayload,
  getCurrentChannel,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import uuid from 'react-native-uuid';
import { ChatActionOrdersDrawer } from './drawers/chat-actions-orders-drawer';

interface ChatActionDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: () => void;
}

export const ChatActionDrawer: React.FC<ChatActionDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
}) => {
  const { type, suggestions, timetoken } = actionDrawer;
  const pubnub = usePubNub();
  const publishFunction = usePublishMessage(pubnub);
  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id;
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;

  const onPublishMessage = async (
    type: MessageType,
    data: any,
    text?: string
  ) => {
    try {
      const messageId = uuid.v4() as string;

      const message: MessagePayload = {
        cId: channelId,
        sId: userId,
        type,
        _id: messageId,
        cAt: moment().valueOf(),
        user: {
          lName: userDetails?.lastName,
          fName: userDetails?.firstName,
          mbl: userDetails?.mobile,
          email: userDetails?.email,
          id: userDetails?.id,
        },
        chnType: channel?.channelType,
        _v: 2,
        data,
        text,
      };
      await publishFunction
        .publishMessage(channelId, message, userId)
        .then(() => {
          pubnub.addMessageAction({
            channel: channelId,
            messageTimetoken: timetoken,
            action: { type: type, value: messageId },
          });
        });
    } catch (e) {
      console.error(e);
    }
  };

  switch (type) {
    case ChatActionType.SEND_PRICES:
      return (
        <ChatActionPricesDrawer
          actionDrawer={actionDrawer}
          onCloseDrawer={onCloseDrawer}
          publishMessage={onPublishMessage}
          suggestions={suggestions}
        />
      );
    case ChatActionType.SEND_INVOICES:
      return (
        <ChatActionInvoicesDrawer
          actionDrawer={actionDrawer}
          onCloseDrawer={onCloseDrawer}
          publishMessage={onPublishMessage}
        />
      );
    case ChatActionType.SEND_SCHEMES:
      return (
        <ChatActionSchemesDrawer
          actionDrawer={actionDrawer}
          onCloseDrawer={onCloseDrawer}
          publishMessage={onPublishMessage}
        />
      );
    case ChatActionType.SEND_ORDERS:
      return (
        <ChatActionOrdersDrawer
          actionDrawer={actionDrawer}
          onCloseDrawer={onCloseDrawer}
          publishMessage={onPublishMessage}
        />
      );
    default:
      return null;
  }
};
