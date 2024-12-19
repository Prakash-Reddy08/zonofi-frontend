import React, { useCallback, useEffect, useRef, useState} from 'react';
import { EmptyConversationView } from './empty-conversation-view';
import './message-list.scss';
import { isEmpty } from 'lodash';
import {
  MessageListProps,
  chatStyles,
  useMessageListCore,
} from '@zonofi/chats-common';
import { UnreadCountBubble } from './unread-count-bubble';
import { displayDateTime, MessageEnvelope, colors } from '@zonofi/common';
import { MessageItem } from '../message-item';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';

export const MessageList: React.FC<MessageListProps> = ({
  isAppChannel,
  navigateToIssueThread,
  channelId: subChannelId,
}) => {
  const channel = useAppSelector(getCurrentChannelId);
  const channelId = subChannelId || channel;

  const {
    prevChannelId,
    scrolledBottom,
    setScrolledBottom,
    unreadMessages,
    messages,
    initMessagesLoaded,
    fetchHistory,
    fetchingMessages,
    hasNewMessages,
    goToBottom,
  } = useMessageListCore({ channelId });

  const listRef = useRef<HTMLDivElement>(null);
  const [loadMore, setLoadMore] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [scrolledItems, setScrolledItems] = useState(0);
  const [isApiCalled, setIsApiCalled] = useState(false);

  const scrollToItem = useCallback((key: string) => {
    const item = listRef.current?.querySelector(`[data-key="${key}"]`);
    if (item) {
      item.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const fetchMoreHistory = async () => {
      if (loadMore && !fetchingMessages && !isApiCalled) {
        setIsApiCalled(true);
        await fetchHistory();
        setIsApiCalled(false);
        setLoadMore(false);
      }
    };

    if (loadMore && !initMessagesLoaded[channelId]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channelId, loadMore, fetchingMessages, isApiCalled]);

  const handleScroll = () => {
    if (listRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listRef.current;

      if (scrollTop <= 0 && !fetchingMessages) {
        setScrolledItems((prev) => prev + 1);

        if (scrolledItems >= 25) {
          setLoadMore(true);
          setScrolledItems(0);
        }
      }
      setScrolledBottom(scrollHeight - scrollTop <= clientHeight + 10);
    }
  };

  const scrollToBottom = useCallback(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: 'smooth',
    });
    setScrolledBottom(false);
  }, []);

  const scrollToTop = useCallback(() => {
    listRef.current?.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    setScrolledBottom(false);
  }, []);

  useEffect(() => {
    if (!hasInteracted) return;

    if (prevChannelId !== channelId || goToBottom || hasNewMessages) {
      scrollToBottom();
    } else if (!scrolledBottom) {
      scrollToTop();
    }
  }, [channelId, goToBottom, hasNewMessages, prevChannelId, scrolledBottom, scrollToBottom, scrollToTop, hasInteracted]);

  useEffect(() => {
    if (channelId !== prevChannelId && listRef.current) {
      scrollToBottom();
    }
  }, [channelId, prevChannelId, scrollToBottom]);

  const handleUserInteraction = useCallback(() => {
    setHasInteracted(true);
  }, []);

  useEffect(() => {
    const ref = listRef.current;
    ref?.addEventListener('scroll', handleUserInteraction);
    return () => ref?.removeEventListener('scroll', handleUserInteraction);
  }, [handleUserInteraction]);

  const renderMessageList = useCallback(
    (msgList: MessageEnvelope[]) =>
      msgList
        .sort((a, b) => Number(b.timetoken) - Number(a.timetoken))
        .map((message) => (
          <MessageItem
            key={message.timetoken}
            envelope={message}
            isAppChannel={isAppChannel}
            navigateToIssueThread={navigateToIssueThread}
            scrollToItem={scrollToItem}
          />
        )),
    [isAppChannel, navigateToIssueThread, scrollToItem]
  );

  const hasNonDeletedMessages = useCallback(
    (msgList: MessageEnvelope[]) =>
      msgList.some(({ actions }) =>
        isEmpty(Object.keys(actions?.['deleted'] || {}))
      ),
    []
  );

  return (
    <div className="pn-msg-list">
      <UnreadCountBubble
        unreadMessages={unreadMessages}
        scrollToBottom={scrollToBottom}
      />
      {!fetchingMessages && isEmpty(messages) ? (
        <EmptyConversationView />
      ) : (
        <div
          ref={listRef}
          className="pn-msg-list-scroller"
          onScroll={handleScroll}
        >
          {Object.entries(messages).map(
            ([date, msgList]) =>
              hasNonDeletedMessages(msgList) && (
                <React.Fragment key={date}>
                  {renderMessageList(msgList)}
                  <div
                    className="dateSeparator comms-font-size-regular"
                    style={{
                      ...chatStyles.fontSemiBold12Secondary,
                      borderColor: colors.gainsboro,
                    }}
                  >
                    {displayDateTime(date, 'date')}
                  </div>
                </React.Fragment>
              )
          )}
        </div>
      )}
    </div>
  );
};
