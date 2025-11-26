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
  finService,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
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
  ChatActionCreateOrder,
  ChatActionAcceptPaymentDrawer,
  ChatActionSendDispatchNotesDrawer,
  ChatActionSendOrderReceiptDrawer,
  ChatActionSendPaymentReceipt,
  SurveyDetailsDrawer,
  TriggerBotDrawer,
} from './drawers';

import { ChatActionSendPaymentRequest } from '@zonofi/commerce-common';

import './chat-action-drawer.scss';
import { ChatActionType, MessagePayload, MessageType } from '@zonofi/common';
import { usePublishMessage } from '@zonofi/chats-common';
import CreateDispatchNote from './drawers/create-dispatch-note/create-dispatch-note';
import { DispatchNoteDetailDrawer } from '@zonofi/commerce-dispatch-stack';
import { ReviewAcceptPaymentDrawer } from '@zonofi/commerce-common';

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
  const { type, customerId, timetoken } = actionDrawer;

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
      const messageId = uuidv4() as string;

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
        await publishMessage({ channelId, message }).then(() => {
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
            finService.trackEvent(trackEventType);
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
          finService.trackEvent(trackEventType);
        }
        await publishBotMessage(sellerWorkspaceId, data, onSuccess);
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (
    !customerId &&
    (type === ChatActionType.SEND_LEDGER ||
      type === ChatActionType.CREATE_ORDER ||
      type === ChatActionType.SEND_INVOICES)
  ) {
    return null;
  }

  switch (type) {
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
    case ChatActionType.TRIGGER_BOT:
      return <TriggerBotDrawer />;
    case ChatActionType.VIEW_CAMPAIGN:
      return <ChatActionViewCampaignDrawer isWindowComponent={true} />;
    case ChatActionType.CREATE_ORDER:
      return <ChatActionCreateOrder />;
    case ChatActionType.ACCEPT_PAYMENT:
      return <ChatActionAcceptPaymentDrawer />;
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
      return <ReviewAcceptPaymentDrawer />;
    case ChatActionType.SEND_TEMPLATE:
      return <ChatDrawerForSendTemplate publishMessage={onPublishMessage} />;
    case ChatActionType.REVIEW_PAYMENT_INVOICE:
      return <ChatActionReviewInvoiceDrawer />;
    case ChatActionType.SEND_PRICE_LIST:
      return <ChatActionSendPriceListDrawer />;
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
    case ChatActionType.SURVAY_FORM_ANSWERS:
      return <SurveyDetailsDrawer />;
    default:
      return null;
  }
};
