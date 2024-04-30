import React, { useEffect, useRef, useState } from 'react';
import { ZoeyEmptyChat, ZoeyMessageBubble } from '../zoey-components';
import './zoey-conversation.scss';
import {
  dispatch,
  getIsScrollToBottom,
  getZoeyActiveScreen,
  updateScrollToBottom,
  updateZoeyScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  PendingDraftOrders,
  PendingInvoices,
  PendingSubmittedOrders,
  ChatActionSendPaymentRequest,
} from '../zoey-pages';
import { useMessageListCore, } from '@zonofi/communication-components';
export const ZoeyConversation: React.FC = () => {
  const conversationRef = useRef<HTMLDivElement>(null);
  const zoeyCurrentScreen = useAppSelector(getZoeyActiveScreen);
  const newMessageSent = useAppSelector(getIsScrollToBottom);

  const [loadMore, setLoadMore] = useState(false);

  const {
    channel,
    fetchHistory,
    messages,
    prevChannel,
    prevMessages,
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
        return <ChatActionSendPaymentRequest  />;
      case 'pendingSubmittedOrders':
        return <PendingSubmittedOrders />;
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
