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
import { PendingInvoices, PendingSubmittedOrders } from '../zoey-pages';
import { useMessageListCore } from '@zonofi/communication-components';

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
        return <PendingInvoices />;
      case 'pendingSubmittedOrders':
        return <PendingSubmittedOrders />;
      default:
        return null;
    }
  };

  const handleScroll = () => {
    if (conversationRef.current) {
      const { scrollTop } = conversationRef.current;
      if (scrollTop < 10) {
        setLoadMore(true);
      }
    }
  };

  useEffect(() => {
    if (newMessageSent) {
      console.log('81');
      scrollToBottom();
      dispatch(updateScrollToBottom(false));
    }
    if (!scrolledBottom) return;
    // if (prevMessages?.length !== messages.length) scrollToBottom();
    if (prevChannel !== channel) scrollToBottom();
  }, [
    channel,
    messages.length,
    newMessageSent,
    prevChannel,
    prevMessages?.length,
    scrolledBottom,
  ]);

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
      console.log('110');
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
