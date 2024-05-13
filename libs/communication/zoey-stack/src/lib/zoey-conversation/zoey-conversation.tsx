import React, { useEffect, useRef, useState } from 'react';
import { ZoeyEmptyChat, ZoeyMessageBubble } from '../zoey-components';
import { usePubNub } from 'pubnub-react';
import uuid from 'react-native-uuid';
import './zoey-conversation.scss';
import {
  MessagePayload,
  TrackEventType,
  dispatch,
  getIsScrollToBottom,
  getZoeyActiveScreen,
  updateScrollToBottom,
  updateZoeyScreen,
  useAppSelector,
  useTrackEventMutation,
  getCurrentChannel,
  getUserData,
  getChatActionDrawer,
  getWorkspaceId,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import {
  PendingDraftOrders,
  PendingSubmittedOrders,
  ChatActionSendPaymentRequest,
} from '../zoey-pages';
import { MessageType } from '@zonofi/shared';
import moment from 'moment';
import { useMessageListCore, usePublishMessage } from '@zonofi/pubnub-common';

export const ZoeyConversation: React.FC = () => {
  const pubnub = usePubNub();
  const { publishMessage, publishBotMessage } = usePublishMessage(pubnub);
  const conversationRef = useRef<HTMLDivElement>(null);
  const zoeyCurrentScreen = useAppSelector(getZoeyActiveScreen);
  const newMessageSent = useAppSelector(getIsScrollToBottom);
  const [trackEventAPI] = useTrackEventMutation();
  const userDetails = useAppSelector(getUserData);
  const userId = userDetails?.id;
  const channel_ = useAppSelector(getCurrentChannel);
  const channelId = channel_?.id;
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const { timetoken } = actionDrawer;

  const [loadMore, setLoadMore] = useState(false);

  const {
    channel,
    fetchHistory,
    messages,
    prevChannel,
    scrolledBottom,
    setScrolledBottom,
    initMessagesLoaded,
  } = useMessageListCore({ isZoey: true });

  async function fetchMoreHistory() {
    await fetchHistory();
    setLoadMore(false);
  }

  const scrollToBottom = () => {
    if (!conversationRef.current || !conversationRef.current.scroll) return;
    setScrolledBottom(true);
    conversationRef.current.scroll({
      top: conversationRef.current.scrollHeight,
    });
  };

  const onPublishMessage = async (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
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
          email: userDetails?.email || '',
          id: userDetails?.id,
        },
        chnType: channel_?.channelType,
        _v: 2,
        data,
        text,
      };
      if (!isBot)
        await publishMessage(channelId, message, userId).then(() => {
          const messageTypeEventTypeConfig = {
            [MessageType.PRICE_LIST?.toString()]:
              TrackEventType.SEND_PRICE_ENQUIRY,
            [MessageType.INVOICE_LIST?.toString()]:
              TrackEventType.SEND_INVOICES,
            [MessageType.SCHEME_LIST?.toString()]: TrackEventType.SEND_SCHEMES,
            [MessageType.PAYMENT?.toString()]:
              TrackEventType.SEND_PAYMENT_REQUEST,
          };
          const trackEventType = messageTypeEventTypeConfig[type];
          if (trackEventType) {
            trackEventAPI({ eventType: trackEventType });
          }
          if (timetoken) {
            pubnub.addMessageAction({
              channel: channelId,
              messageTimetoken: timetoken,
              action: { type: type, value: messageId },
            });
          }
        });
      else {
        const messageTypeEventTypeConfig = {
          [MessageType.PRICE_LIST?.toString()]:
            TrackEventType.SEND_PRICE_ENQUIRY,
          [MessageType.INVOICE_LIST?.toString()]: TrackEventType.SEND_INVOICES,
          [MessageType.SCHEME_LIST?.toString()]: TrackEventType.SEND_SCHEMES,
          [MessageType.PAYMENT?.toString()]:
            TrackEventType.SEND_PAYMENT_REQUEST,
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

  const renderConversation = () => {
    switch (zoeyCurrentScreen) {
      case 'welcome':
        return <ZoeyEmptyChat />;
      case 'chat':
        return messages?.map((m) => {
          const { message, timetoken } = m;
          return (
            <ZoeyMessageBubble
              message={message}
              key={timetoken}
              timetoken={timetoken}
            />
          );
        });
      case 'pendingInvoices':
        // return <PendingInvoices />;
        return (
          <ChatActionSendPaymentRequest onPublishMessage={onPublishMessage} />
        );
      case 'pendingSubmittedOrders':
        return <PendingSubmittedOrders onPublishMessage={onPublishMessage} />;
      case 'pendingDraftOrders':
        return <PendingDraftOrders />;
      default:
        return null;
    }
  };

  const handleScroll = () => {
    if (conversationRef.current) {
      const { scrollTop } = conversationRef.current;
      if (scrollTop <= 200) {
        setLoadMore(true);
      }
    }
  };

  useEffect(() => {
    if (newMessageSent) {
      dispatch(updateScrollToBottom(false));
    }
    if (!scrolledBottom) return;
    if (prevChannel !== channel) {
      scrollToBottom();
    }
  }, [channel, newMessageSent, prevChannel, scrolledBottom]);

  useEffect(() => {
    if (messages.length > 0 && zoeyCurrentScreen === 'welcome')
      setTimeout(() => {
        dispatch(updateZoeyScreen('chat'));
      }, 200);
  }, [messages.length]);

  useEffect(() => {
    if (!loadMore || !initMessagesLoaded?.[channel]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channel, loadMore]);

  useEffect(() => {
    if (conversationRef.current && zoeyCurrentScreen === 'chat') {
      scrollToBottom();
    }
  }, [zoeyCurrentScreen]);

  return (
    <div
      className={`zoey-conversation ${
        zoeyCurrentScreen === 'chat' || zoeyCurrentScreen === 'welcome'
          ? 'zoey-conversation-chat-bg'
          : 'zoey-conversation-page-bg'
      }`}
      ref={conversationRef}
      onScroll={handleScroll}
    >
      {renderConversation()}
    </div>
  );
};
