import React, { useCallback, useEffect, useRef, useState } from 'react';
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
    toBottom,
  } = useMessageListCore({ channelId });

  const listRef = useRef<HTMLDivElement>(null);
  const [loadMore, setLoadMore] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Scroll to a specific item in the message list
  const scrollToItem = useCallback((key: string) => {
    const item = listRef.current?.querySelector(`[data-key="${key}"]`);
    if (item) {
      item.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Fetch more history when needed
  useEffect(() => {
    async function fetchMoreHistory() {
      if (loadMore && !fetchingMessages) {
        await fetchHistory();
        setLoadMore(false);
      }
    }

    if (loadMore && !initMessagesLoaded[channelId]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channelId, loadMore, fetchingMessages]);

  // Scroll handler to check if we're at the top or bottom
  const handleScroll = () => {
    if (listRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listRef.current;

      // Scrolling up, check for pagination at the top
      if (scrollTop <= 0 && !fetchingMessages) {
        setLoadMore(true);
      }

      // Scrolling down, check for the bottom
      if (scrollHeight - scrollTop <= clientHeight + 10) {
        setScrolledBottom(true);
      } else {
        setScrolledBottom(false);
      }
    }
  };

  // Scroll to the bottom of the messages when necessary
  const scrollToBottom = useCallback(() => {
    if (listRef.current) {
      listRef.current.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: 'smooth',
      });
      toBottom();
    }
  }, [toBottom]);

  // Scroll to the top of the messages
  const scrollToTop = useCallback(() => {
    if (listRef.current) {
      listRef.current.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      setScrolledBottom(false);
    }
  }, []);

  useEffect(() => {
    if (!hasInteracted) return;

    if (goToBottom) {
      scrollToBottom();
    }

    if (prevChannelId !== channelId) {
      scrollToBottom();
    }

    if (!scrolledBottom) {
      scrollToTop();
    }

    if (hasNewMessages) {
      scrollToBottom();
    }
  }, [channelId, goToBottom, hasNewMessages, prevChannelId, scrolledBottom, scrollToBottom, scrollToTop, hasInteracted]);

  const handleUserInteraction = () => {
    setHasInteracted(true);
  };

  useEffect(() => {
    // Add event listener for scroll interactions
    if (listRef.current) {
      listRef.current.addEventListener('scroll', handleUserInteraction);
    }

    return () => {
      if (listRef.current) {
        listRef.current.removeEventListener('scroll', handleUserInteraction);
      }
    };
  }, []);

  // Render the message list
  const renderMessageList = useCallback(
    (msgList: MessageEnvelope[]) => {
      return msgList
        .sort((a, b) => Number(b.timetoken) - Number(a.timetoken))
        .map((message) => (
          <MessageItem
            key={message.timetoken}
            envelope={message}
            isAppChannel={isAppChannel}
            navigateToIssueThread={navigateToIssueThread}
            scrollToItem={scrollToItem}
          />
        ));
    },
    [isAppChannel, navigateToIssueThread, scrollToItem]
  );

  const hasNonDeletedMessages = useCallback((msgList: MessageEnvelope[]) => {
    return msgList.some(({ actions }) =>
      isEmpty(Object.keys(actions?.['deleted'] || {}))
    );
  }, []);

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
