import React, { useRef, useState } from 'react';
import { EmptyConversationView } from './empty-conversation-view';
import './message-list.scss';
import { isEmpty } from 'lodash';
import {
  ChatSVGS,
  MessageListProps,
  chatStyles,
  groupMessagesByDay,
  useMessageListCore,
} from '../../common';
import { UnreadCountBubble } from './unread-count-bubble';
import { displayDateTime, theme } from '@zonofi/common';
import { MessageItem } from '../message-item';

export const MessageList: React.FC<MessageListProps> = ({
  isAppChannel,
  navigateToIssueThread,
}) => {
  const {
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    messages,
    channelId,
    initMessagesLoaded,
    fetchHistory,
    fetchingMessages,
  } = useMessageListCore({ isZoey: false });

  const listRef = useRef<HTMLDivElement>(null);
  const [loadMore, setLoadMore] = useState(false);

  // useEffect(() => {
  //   async function fetchMoreHistory() {
  //     await fetchHistory();
  //     setLoadMore(false);
  //   }

  //   if (!loadMore || !initMessagesLoaded[channelId]) return;
  //   fetchMoreHistory();
  // }, [initMessagesLoaded, channelId, loadMore]);

  // const groupedMessages = groupMessagesByDay(messages);

  const handleScroll = () => {
    if (listRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = listRef.current;
      if (scrollTop !== -1) {
        setScrolledBottom(false);
      }
      if (scrollHeight + scrollTop <= clientHeight + 10) {
        setLoadMore(true);
      }
    }
  };

  const scrollToBottom = () => {
    if (!listRef.current || !listRef.current.scroll) return;
    setScrolledBottom(true);
    setUnreadMessages(0);
    listRef.current.scroll({ top: -1 });
  };

  const scrollToItem = (key: string) => {
    const item = listRef.current?.querySelector(`[data-key="${key}"]`);
    if (item) {
      item.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
          {Object.entries(messages).map(([date, msgList]) => (
            <React.Fragment key={date}>
              {msgList
                .sort((a, b) => Number(b.timetoken) - Number(a.timetoken))
                .map((message, index) => (
                  <React.Fragment key={message.timetoken}>
                    <MessageItem
                      envelope={message}
                      isAppChannel={isAppChannel}
                      navigateToIssueThread={navigateToIssueThread}
                      scrollToItem={scrollToItem}
                    />
                    {index === msgList.length - 1 && (
                      <div className="dateSeparator">
                        <div
                          className="dateSeparator__line"
                          style={{ background: theme.text.secondary }}
                        />
                        <div
                          className="dateSeparator__text"
                          style={chatStyles.fontRegular12Secondary}
                        >
                          {displayDateTime(date, 'date')}
                        </div>
                        <div
                          className="dateSeparator__line"
                          style={{ background: theme.text.secondary }}
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};
