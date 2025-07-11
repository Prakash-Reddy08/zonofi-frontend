import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { EmptyConversationView } from './empty-conversation-view';
import './message-list.scss';
import { isEmpty } from 'lodash';
import {
  MessageListProps,
  chatStyles,
  groupMessagesByDay,
  useMessageListCore,
} from '@zonofi/chats-common';
import { UnreadCountBubble } from './unread-count-bubble';
import {
  displayDateTime,
  colors,
  elementInViewport,
  MessageEnvelope,
  ChatActionType,
} from '@zonofi/common';
import { MessageItem } from '../message-item';
import {
  getChatActionDrawer,
  getCurrentChannelId,
  getIsJTBDTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const MessageList: React.FC<MessageListProps> = ({
  isAppChannel,
  navigateToIssueThread,
  channelId: subChannelId,
  footerRef,
  messages = [],
  showGroupMessages,
  listRefGroupMessages,
  listRef,
}) => {
  const channel = useAppSelector(getCurrentChannelId);
  const channelId = subChannelId || channel;

  const {
    prevChannelId,
    scrolledBottom,
    setScrolledBottom,
    setScrolledBottomGroup,
    scrolledBottomGroup,
    unreadMessages,
    groupedMessages,
    initMessagesLoaded,
    fetchHistory,
    fetchGroupMessagesHistory,
    fetchingGroupMessages,
    setScrolledTop,
    scrolledTop,
    fetchingMessages,
    hasNewMessages,
    goToBottom,
    getWaGroupMessages,
    getWaGroupMessagesResponse,
    toBottom,
    timestamp,
  } = useMessageListCore({ channelId, listRefGroupMessages });

  const chatActionDrawer = useAppSelector(getChatActionDrawer);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);
  const allMessages: (string | MessageEnvelope)[] = useMemo(() => {
    if (showGroupMessages) {
      const gMsgs = groupMessagesByDay(messages);
      const msgs: (string | MessageEnvelope)[] = Object.entries(gMsgs)
        .filter(([_, msgList]) =>
          msgList.some(({ actions }) =>
            isEmpty(Object.keys(actions?.['deleted'] || {}))
          )
        )
        .reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
          acc.push(...v);
          acc.push(k);
          return acc;
        }, []);
      return msgs;
    } else return groupedMessages;
  }, [messages, showGroupMessages, groupedMessages]);

  showGroupMessages && console.log(allMessages);

  channelId === '8958cc11-a8fc-4b5d-8b8a-f5a2cb4a82d4' &&
    console.log(
      'channelId i want to know',
      channelId,
      groupedMessages,
      allMessages
    );

  // const listRef = useRef<HTMLDivElement>(null);
  // const listRefGroupMessages = useRef<HTMLDivElement>(null);
  const lastItemRef = useRef<HTMLDivElement>(null);
  const lastGroupMessageItemRef = useRef<HTMLDivElement>(null);
  const firstGroupMessageItemRef = useRef<HTMLDivElement>(null);

  const [loadMore, setLoadMore] = useState(false);
  const [loadMoreGroupMessages, setLoadMoreGroupMessages] = useState(false);
  const [focusedMessage, setFocusedMessage] = useState<string | number | null>(
    null
  );
  const [isAtBottom, setIsAtBottom] = useState<boolean>(true);

  const scrollToItem = useCallback(
    (key: string) => {
      // Check if the message exists in allMessages
      if (
        !allMessages.some(
          (msg) => typeof msg === 'object' && msg?.message?._id === key
        )
      ) {
        console.warn('Message not found in allMessages, skipping scroll');
        return;
      }

      const ref = showGroupMessages ? listRefGroupMessages : listRef;
      const item = ref?.current?.querySelector(
        `[data-key="${key}"]`
      ) as HTMLElement | null;

      if (item && ref?.current) {
        const parent = ref.current;

        // if (showGroupMessages) {
        // New behavior: Scroll item to center
        const parentHeight = parent.clientHeight;
        const itemTop = item.offsetTop;
        const itemHeight = item.clientHeight;

        const scrollPosition = itemTop - parentHeight / 2 + itemHeight / 2;
        parent.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        });
        // } else {
        // Original behavior: Just bring item into view
        item.scrollIntoView({ behavior: 'smooth' });
        // }
      } else {
        console.warn('Message element not found in DOM, skipping scroll');
      }
    },
    [showGroupMessages, allMessages]
  );

  const scrollToItemGroupMessage = useCallback((dataKey: string | null) => {
    console.log(
      'scrollToItemGroupMessage is called with listRef : ',
      listRefGroupMessages
    );
    if (listRefGroupMessages && listRefGroupMessages?.current) {
      const messageElement = listRefGroupMessages?.current?.querySelector(
        `[data-key="${dataKey}"]`
      ) as HTMLElement | null;
      console.log(
        'MessageElementInGroup : ',
        messageElement,
        ' dataKey : ',
        dataKey
      );
      if (messageElement) {
        const parent = listRefGroupMessages.current;

        // New behavior: Scroll messageElement to center
        const parentHeight = parent.clientHeight;
        const messageElementTop = messageElement.offsetTop;
        const messageElementHeight = messageElement.clientHeight;

        const scrollPosition =
          messageElementTop - parentHeight / 2 + messageElementHeight / 2;
        parent.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        });
      }
    }
  }, []);

  useEffect(() => {
    const fetchMoreHistory = async () => {
      if (loadMore && !fetchingMessages) {
        await fetchHistory();
        setLoadMore(false);
      }
    };

    if (loadMore && !initMessagesLoaded[channelId]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channelId, loadMore, fetchingMessages, fetchHistory]);

  const handleScroll = () => {
    setScrolledBottom(false);
    if (lastItemRef && lastItemRef?.current) {
      const endReached = elementInViewport(lastItemRef?.current);
      if (endReached) {
        setLoadMore(true);
      }
    }
  };

  const handleScrollGroupMessages = () => {
    setScrolledBottomGroup(false);
    setScrolledTop(false);

    if (listRefGroupMessages?.current) {
      const { scrollTop, scrollHeight, clientHeight } =
        listRefGroupMessages.current;
      const distanceToBottom = scrollHeight - (scrollTop + clientHeight);

      // If user is within 10px of bottom, consider them "at bottom"
      setIsAtBottom(distanceToBottom < 30);
    }

    if (
      (lastGroupMessageItemRef && lastGroupMessageItemRef?.current) ||
      (firstGroupMessageItemRef && firstGroupMessageItemRef?.current)
    ) {
      const topEndReached = elementInViewport(
        firstGroupMessageItemRef?.current
      );
      const bottomEndReached = elementInViewport(
        lastGroupMessageItemRef?.current
      );
      if (topEndReached) {
        setScrolledBottomGroup(true);
        setLoadMoreGroupMessages(true);
      } else if (isAtBottom || bottomEndReached) {
        setScrolledTop(true);
        setLoadMoreGroupMessages(true);
      } else {
        setLoadMoreGroupMessages(false);
      }
    }

    console.log(scrolledTop, scrolledBottomGroup, loadMoreGroupMessages);
  };

  const scrollToBottom = useCallback(() => {
    const ref = listRef;
    if (ref?.current && !showGroupMessages) {
      const { scrollHeight } = ref.current;
      ref.current?.scrollTo({
        top: scrollHeight,
        behavior: 'smooth',
      });
      toBottom();
    }
  }, [toBottom]);

  useEffect(() => {
    if (goToBottom) scrollToBottom();
    if (prevChannelId !== channelId) scrollToBottom();
    if (!scrolledBottom) return;
    if (hasNewMessages) scrollToBottom();
    if (isJtbdTourActive) scrollToBottom();
  }, [
    channelId,
    goToBottom,
    hasNewMessages,
    prevChannelId,
    scrollToBottom,
    scrolledBottom,
    isJtbdTourActive,
  ]);

  useEffect(() => {
    console.log('useEffect triggered:', {
      loadMoreGroupMessages,
      fetchingGroupMessages,
    });
    if (loadMoreGroupMessages && !fetchingGroupMessages) {
      (async () => {
        fetchGroupMessagesHistory();
        setLoadMoreGroupMessages(false);
      })();
    }
  }, [loadMoreGroupMessages, fetchingGroupMessages]);

  return (
    <div className="pn-msg-list">
      <UnreadCountBubble
        unreadMessages={unreadMessages}
        scrollToBottom={!showGroupMessages ? scrollToBottom : () => {}}
      />
      {!fetchingMessages && isEmpty(groupedMessages) ? (
        <EmptyConversationView />
      ) : (
        <div
          ref={
            showGroupMessages ? listRefGroupMessages || null : listRef || null
          }
          className="pn-msg-list-scroller"
          onScroll={
            showGroupMessages ? handleScrollGroupMessages : handleScroll
          }
          onClick={() => {
            console.log('ListRef onclick group messages : ', listRef);
          }}
          style={{
            overflow:
              chatActionDrawer?.open &&
              chatActionDrawer?.type === ChatActionType?.TAG_MANAGEMENT
                ? 'unset'
                : 'scroll',
          }}
        >
          {showGroupMessages && (
            <div
              id="firstGroupMessageItemRef"
              className="png-msg-list-placeholder"
              ref={firstGroupMessageItemRef}
            />
          )}
          {allMessages.map((item) => {
            showGroupMessages && console.log(item);
            channelId === '8958cc11-a8fc-4b5d-8b8a-f5a2cb4a82d4' &&
              console.log(item, 'item is rendering');
            if (typeof item === 'string') {
              return (
                <div
                  className="dateSeparator comms-font-size-regular"
                  style={{
                    ...chatStyles.fontSemiBold12Secondary,
                    borderColor: colors.gainsboro,
                  }}
                >
                  {displayDateTime(item, 'date')}
                </div>
              );
            } else {
              return (
                <MessageItem
                  key={item.timetoken}
                  envelope={item}
                  isAppChannel={isAppChannel}
                  navigateToIssueThread={navigateToIssueThread}
                  scrollToItem={scrollToItem}
                  scrollToItemGroupMessage={scrollToItemGroupMessage}
                  channelId={channelId}
                  footerRef={footerRef}
                  getWaGroupMessages={getWaGroupMessages}
                  getWaGroupMessagesResponse={getWaGroupMessagesResponse}
                  showGroupMessages={showGroupMessages}
                  focusedMessage={focusedMessage}
                  setFocusedMessage={setFocusedMessage}
                  listRefGroupMessages={listRefGroupMessages}
                />
              );
            }
          })}
          {showGroupMessages && (
            <div id="lastGroupMessageItemRef" ref={lastGroupMessageItemRef} />
          )}
          {!showGroupMessages && <div ref={lastItemRef} />}
        </div>
      )}
    </div>
  );
};
