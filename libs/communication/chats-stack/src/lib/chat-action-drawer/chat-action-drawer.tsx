import React from 'react';
import { ChatActionType, MessageType } from '@zonofi/shared';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/comms-helpers';
import {
  MessagePayload,
  getChatActionDrawer,
  getCurrentChannel,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import uuid from 'react-native-uuid';
import { ChatActionOrdersDrawer } from './drawers/chat-actions-orders-drawer';
import {
  ChatActionCreateInvoiceDrawer,
  ChatActionInvoicesDrawer,
  ChatActionPricesDrawer,
  ChatActionSchemesDrawer,
} from './drawers';
import { ChatActionsLedgersDrawer } from './drawers/chat-action-ledgers-drawer';

export const ChatActionDrawer: React.FC<any> = () => {
  const pubnub = usePubNub();
  const publishFunction = usePublishMessage(pubnub);
  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id;
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { type, suggestions, timetoken } = actionDrawer;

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
          publishMessage={onPublishMessage}
          suggestions={suggestions}
        />
      );
    case ChatActionType.SEND_INVOICES:
      return <ChatActionInvoicesDrawer publishMessage={onPublishMessage} />;
    case ChatActionType.SEND_SCHEMES:
      return <ChatActionSchemesDrawer publishMessage={onPublishMessage} />;
    case ChatActionType.CREATE_INVOICE:
      return <ChatActionCreateInvoiceDrawer />;
    case ChatActionType.SEND_ORDERS:
      return <ChatActionOrdersDrawer publishMessage={onPublishMessage} />;
    case ChatActionType.SEND_LEDGER:
      return <ChatActionsLedgersDrawer publishMessage={onPublishMessage} />;
    default:
      return null;
  }
};
