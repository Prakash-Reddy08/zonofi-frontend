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

  useEffect(() => {
    async function fetchMoreHistory() {
      await fetchHistory();
      setLoadMore(false);
    }

    if (!loadMore || !initMessagesLoaded[channelId]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channelId, loadMore]);

  const handleScroll = () => {
    if (listRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listRef.current;
      if (scrollTop < -1) {
        setScrolledBottom(false);
      } else {
        toBottom();
      }
      if (scrollHeight + scrollTop <= clientHeight + 10) {
        setLoadMore(true);
      }
    }
  };

  const scrollToBottom = () => {
    if (!listRef.current || !listRef.current.scroll) return;
    listRef.current.scroll({ top: -1 });
    toBottom();
  };

  const scrollToItem = (key: string) => {
    const item = listRef.current?.querySelector(`[data-key="${key}"]`);
    if (item) {
      item.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (goToBottom) scrollToBottom();
    if (prevChannelId !== channelId) scrollToBottom();
    if (!scrolledBottom) return;
    if (hasNewMessages) scrollToBottom();
  }, [channelId, goToBottom, hasNewMessages, prevChannelId, scrolledBottom]);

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
    [isAppChannel]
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
