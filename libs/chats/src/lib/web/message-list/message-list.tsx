import React, { useEffect, useRef, useState } from 'react';
import { EmptyConversationView } from './empty-conversation-view';
import './message-list.scss';
import { isEmpty } from 'lodash';
import {
  ChatSVGS,
  chatStyles,
  displayDateTime,
  groupMessagesByDay,
  useMessageListCore,
} from '../../common';
import { UnreadCountBubble } from './unread-count-bubble';
import { theme } from '@zonofi/common';
import { MessageTemplate } from '../message-template';

export const MessageList: React.FC = () => {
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

  const groupedMessages = groupMessagesByDay(messages);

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

  return (
    <div
      style={{
        backgroundImage: `url(${ChatSVGS.ChatBackground})`,
        backgroundRepeat: 'repeat',
        backgroundColor: '#FCF9F3',
      }}
      className="pn-msg-list"
    >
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
          {Object.keys(groupedMessages).map((date) => (
            <React.Fragment key={date}>
              {groupedMessages[date]
                .sort((a, b) => Number(b.timetoken) - Number(a.timetoken))
                .map((message, index) => (
                  <React.Fragment key={message.timetoken}>
                    {/* <div>
                      {message.timetoken} {message.message.type}
                    </div> */}
                    <MessageTemplate envelope={message} />
                    {/* <MessageItem
                    envelope={message}
                    allowActions={true}
                    scrollToItem={scrollToItem}
                  /> */}
                    {index === groupedMessages[date].length - 1 && (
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
