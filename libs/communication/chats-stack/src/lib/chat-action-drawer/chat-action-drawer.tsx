import React from 'react';
import { usePubNub } from 'pubnub-react';
import {
  TrackEventType,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import uuid from 'react-native-uuid';
import {
  ChatActionCreateInvoiceDrawer,
  ChatActionInvoicesDrawer,
  ChatActionProductDetails,
  ChatActionReviewInvoiceDrawer,
  ChatActionSchemesDrawer,
  ChatActionsLedgersDrawer,
  ChatDrawerForCreateCustomer,
  ChatDrawerForCreateOrder,
  ChatDrawerForSendTemplate,
  ChatDrawerForCreateCampaign,
  ChatActionSendPriceListDrawer,
  ChatActionMessageInfoDrawer,
  ChatActionViewCampaignDrawer,
  // ChatActionCreateOrder,
  ChatActionAcceptPaymentDrawer,
  ChatActionSendDispatchNotesDrawer,
  ChatActionSendOrderReceiptDrawer,
  ChatActionSendPaymentReceipt,
} from './drawers';

import {
  ChatActionSendPaymentRequest,
  ReviewAcceptPaymentDrawer,
} from '@zonofi/commerce-common';

import './chat-action-drawer.scss';
import { ChatActionType, MessagePayload, MessageType } from '@zonofi/common';
import { usePublishMessage } from '@zonofi/chats-common';
import CreateDispatchNote from './drawers/create-dispatch-note/create-dispatch-note';
import { DispatchNoteDetailDrawer } from '@zonofi/seller-design-system';
import { ChatActionCreateOrder } from '@zonofi/seller-cart-stack';

export const ChatActionDrawer: React.FC = () => {
  const pubnub = usePubNub();
  const { publishMessage, publishBotMessage } = usePublishMessage();
  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id;
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [trackEventAPI] = useTrackEventMutation();
  const { type, suggestions, timetoken } = actionDrawer;

  React.useEffect(() => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.DETAILS,
      })
    );
  }, [channelId]);

  const onPublishMessage = async (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => {
    console.log('atleast i am here', type, data, text, isBot, onSuccess);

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
        source: '',
      };
      if (!isBot)
        await publishMessage(channelId, message).then(() => {
          const messageTypeEventTypeConfig = {
            [MessageType.PRICE_LIST]: TrackEventType.SEND_PRICE_ENQUIRY,
            [MessageType.INVOICE_LIST]: TrackEventType.SEND_INVOICES,
            [MessageType.SCHEME_LIST]: TrackEventType.SEND_SCHEMES,
            [MessageType.PAYMENT]: TrackEventType.SEND_PAYMENT_REQUEST,
            [MessageType.DISPACH_NOTE]: TrackEventType.SEND_DISPATCH_NOTES,
            [MessageType.ORDER_RECEIPT]: TrackEventType.SEND_ORDER_RECEIPT,
            [MessageType.PAYMENT_RECEIPT]: TrackEventType.SEND_PAYMENT_RECEIPT,
          };
          //@ts-ignore
          const trackEventType = messageTypeEventTypeConfig[type];
          if (trackEventType) {
            trackEventAPI({ eventType: trackEventType });
          }
          if (timetoken)
            pubnub.addMessageAction({
              channel: channelId,
              messageTimetoken: timetoken,
              action: { type: type, value: messageId },
            });
        });
      else {
        const messageTypeEventTypeConfig = {
          [MessageType.PRICE_LIST]: TrackEventType.SEND_PRICE_ENQUIRY,
          [MessageType.INVOICE_LIST]: TrackEventType.SEND_INVOICES,
          [MessageType.SCHEME_LIST]: TrackEventType.SEND_SCHEMES,
          [MessageType.PAYMENT]: TrackEventType.SEND_PAYMENT_REQUEST,
          [MessageType.DISPACH_NOTE]: TrackEventType.SEND_DISPATCH_NOTES,
          [MessageType.ORDER_RECEIPT]: TrackEventType.SEND_ORDER_RECEIPT,
          [MessageType.PAYMENT_RECEIPT]: TrackEventType.SEND_PAYMENT_RECEIPT,
        };
        const trackEventType = messageTypeEventTypeConfig[type];
        if (trackEventType) {
          trackEventAPI({ eventType: trackEventType });
        }
        await publishBotMessage(sellerWorkspaceId, data, onSuccess);
      }
    } catch (e) {
      console.error(e);
    }
  };

  switch (type) {
    // case ChatActionType.SEND_PRICES:
    //   return (
    //     <ChatActionPricesDrawer
    //       publishMessage={onPublishMessage}
    //       suggestions={suggestions}
    //     />
    //   );
    case ChatActionType.SEND_INVOICES:
      return <ChatActionInvoicesDrawer publishMessage={onPublishMessage} />;
    case ChatActionType.SEND_SCHEMES:
      return <ChatActionSchemesDrawer publishMessage={onPublishMessage} />;
    case ChatActionType.CREATE_INVOICE:
      return <ChatActionCreateInvoiceDrawer />;
    case ChatActionType.CREATE_INVOICE_ACTION:
      return <ChatActionCreateInvoiceDrawer />;
    case ChatActionType.SEND_ORDERS:
      return <ChatDrawerForCreateOrder publishMessage={onPublishMessage} />;
    case ChatActionType.SEND_LEDGER:
      return <ChatActionsLedgersDrawer publishMessage={onPublishMessage} />;
    case ChatActionType.SEND_CAMPAIGNS:
      return <ChatDrawerForCreateCampaign />;
    case ChatActionType.VIEW_CAMPAIGN:
      return <ChatActionViewCampaignDrawer isWindowComponent={true} />;
    case ChatActionType.CREATE_ORDER:
      return <ChatActionCreateOrder />;
    case ChatActionType.ACCEPT_PAYMENT:
      return <ChatActionAcceptPaymentDrawer />;
    // case ChatActionType.VIEW_ORDER:
    //   return <x />;
    // case ChatActionType.VIEW_INVOICE:
    //   return <ChatActionViewInvoiceDrawer />;
    case ChatActionType.PRODUCT_DETAILS:
      return <ChatActionProductDetails />;
    case ChatActionType.ACCEPT_CUSTOMER:
      return <ChatDrawerForCreateCustomer publishMessage={onPublishMessage} />;
    case ChatActionType.SEND_PAYMENT_REQUEST:
      return (
        <ChatActionSendPaymentRequest
          onPublishMessage={onPublishMessage}
          fromInvoices_={false}
        />
      );
    case ChatActionType.UPLOAD_PAYMENT:
      return <ChatActionAcceptPaymentDrawer />;
    case ChatActionType.SEND_TEMPLATE:
      return <ChatDrawerForSendTemplate publishMessage={onPublishMessage} />;
    case ChatActionType.REVIEW_PAYMENT_INVOICE:
      return <ChatActionReviewInvoiceDrawer />;
    case ChatActionType.SEND_PRICE_LIST:
      return (
        <ChatActionSendPriceListDrawer
        // suggestions={suggestions ?? ['']}
        // publishMessage={onPublishMessage}
        />
      );
    case ChatActionType.SEND_DISPATCH_NOTES:
      return (
        <ChatActionSendDispatchNotesDrawer publishMessage={onPublishMessage} />
      );
    case ChatActionType.SEND_ORDER_RECEIPT:
      return (
        <ChatActionSendOrderReceiptDrawer publishMessage={onPublishMessage} />
      );
    case ChatActionType.CREATE_DISPATCH_NOTES:
      return <CreateDispatchNote />;
    case ChatActionType.SEND_PAYMENT_RECEIPT:
      return <ChatActionSendPaymentReceipt publishMessage={onPublishMessage} />;
    // case ChatActionType.VIEW_ISSUE_THREAD:
    //   return <div />;
    case ChatActionType.VIEW_DISPATCH_NOTE:
      return (
        <DispatchNoteDetailDrawer
          dispatchId={actionDrawer?.entityId || ''}
          open={actionDrawer.open}
          onClose={() => dispatch(closeChatActionDrawer())}
        />
      );
    case ChatActionType.MESSAGE_INFO:
      return <ChatActionMessageInfoDrawer />;
    case ChatActionType.REVIEW_AND_ACCEPT_PAYMENT:
      return <ReviewAcceptPaymentDrawer />;
    default:
      return null;
  }
};
