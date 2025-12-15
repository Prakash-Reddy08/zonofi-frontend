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
  getCurrentChannel,
  getIsJTBDTourActive,
  useAppSelector,
  useGetLoggedInUserType,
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
  const channel = useAppSelector(getCurrentChannel);
  const channelId = subChannelId || channel?.id || '';
  const customerId = subChannelId ? undefined : channel?.customerId;
  const loggedInUserType = useGetLoggedInUserType();
  const includeInternalNotes = loggedInUserType !== 'distributor';

  const {
    prevChannelId,
    scrolledBottom,
    setScrolledBottom,
    setScrolledBottomGroup,
    unreadMessages,
    groupedMessages,
    initMessagesLoaded,
    fetchHistory,
    fetchGroupMessagesHistory,
    fetchingGroupMessages,
    setScrolledTop,
    fetchingMessages,
    hasNewMessages,
    goToBottom,
    getWaGroupMessages,
    getWaGroupMessagesResponse,
    toBottom,
  } = useMessageListCore({
    channelId,
    customerId,
    includeInternalNotes,
    listRefGroupMessages,
  });

  const chatActionDrawer = useAppSelector(getChatActionDrawer);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);

  // State declarations
  const [focusedMessage, setFocusedMessage] = useState<string | number | null>(
    null
  );
  const [loadMore, setLoadMore] = useState(false);
  const [loadMoreGroupMessages, setLoadMoreGroupMessages] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState<boolean>(true);

  // Refs
  const lastItemRef = useRef<HTMLDivElement>(null);
  const lastGroupMessageItemRef = useRef<HTMLDivElement>(null);
  const firstGroupMessageItemRef = useRef<HTMLDivElement>(null);

  // Compute allMessages - MUST BE BEFORE scrollToItem
  const allMessages: (string | MessageEnvelope)[] = useMemo(() => {
    if (showGroupMessages) {
      const gMsgs = groupMessagesByDay(messages);
      const msgs: (string | MessageEnvelope)[] = Object.entries(gMsgs)
        .filter(([_, msgList]) =>
          (msgList as MessageEnvelope[]).some(({ actions }) =>
            isEmpty(Object.keys(actions?.['deleted'] || {}))
          )
        )
        .reduce((acc: (string | MessageEnvelope)[], [k, v]) => {
          acc.push(...(v as MessageEnvelope[]));
          acc.push(k);
          return acc;
        }, []);
      return msgs;
    } else return groupedMessages;
  }, [messages, showGroupMessages, groupedMessages]);

  showGroupMessages && console.log(allMessages);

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

        // New behavior: Scroll item to center
        const parentHeight = parent.clientHeight;
        const itemTop = item.offsetTop;
        const itemHeight = item.clientHeight;

        const scrollPosition = itemTop - parentHeight / 2 + itemHeight / 2;
        parent.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        });
        // Original behavior: Just bring item into view
        item.scrollIntoView({ behavior: 'smooth' });
      } else {
        console.warn('Message element not found in DOM, skipping scroll');
      }
    },
    [showGroupMessages, allMessages, listRefGroupMessages, listRef]
  );

  const scrollToItemGroupMessage = useCallback(
    (dataKey: string | null) => {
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
    },
    [listRefGroupMessages]
  );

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
  }, [toBottom, listRef, showGroupMessages]);

  // Keyboard navigation - MUST BE AFTER allMessages, scrollToItem, and focusedMessage
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if we're in the message list area
      const messageListElement = showGroupMessages
        ? listRefGroupMessages?.current
        : listRef?.current;

      if (!messageListElement) return;

      // Only handle if focus is within the message list or if no input is focused
      const activeElement = document.activeElement;
      const isInputFocused =
        activeElement?.tagName === 'INPUT' ||
        activeElement?.tagName === 'TEXTAREA';

      if (isInputFocused) return; // Don't interfere with input fields

      // Handle Arrow Down - Navigate to next message
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        navigateToPreviousMessage();
      }

      // Handle Arrow Up - Navigate to previous message
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        navigateToNextMessage();
      }

      // Handle Tab navigation for template buttons
      if (e.key === 'Tab' && focusedMessage) {
        e.preventDefault(); // Prevent default Tab behavior

        const ref = showGroupMessages ? listRefGroupMessages : listRef;
        const focusedElement = ref?.current?.querySelector(
          `[data-key="${focusedMessage}"]`
        ) as HTMLElement | null;

        if (focusedElement) {
          // Get all clickable buttons in the message
          const buttons = Array.from(
            focusedElement.querySelectorAll('button.system-button, button')
          ).filter(
            (btn) => !btn.hasAttribute('disabled')
          ) as HTMLButtonElement[];

          if (buttons.length > 0) {
            if (e.shiftKey) {
              // Shift+Tab - Navigate to top (first) template button
              console.log('Navigating to top template button');
              buttons[0].click();
            } else {
              // Tab - Navigate to bottom (last) template button
              console.log('Navigating to bottom template button');
              buttons[buttons.length - 1].click();
            }
          } else {
            console.log('No clickable buttons found in focused message');
          }
        }
      }

      // Handle Enter key to click first template button
      if (e.key === 'Enter' && focusedMessage) {
        e.preventDefault();
        const ref = showGroupMessages ? listRefGroupMessages : listRef;
        const focusedElement = ref?.current?.querySelector(
          `[data-key="${focusedMessage}"]`
        ) as HTMLElement | null;

        if (focusedElement) {
          // Find the first clickable button in the message (system button or template button)
          const button = focusedElement.querySelector(
            'button.system-button, button'
          ) as HTMLButtonElement | null;

          if (button && !button.disabled) {
            console.log('Clicking button for message:', focusedMessage);
            button.click();
          } else {
            console.log('No clickable button found in focused message');
          }
        }
      }
    };

    const getFirstVisibleMessage = () => {
      const ref = showGroupMessages ? listRefGroupMessages : listRef;
      if (!ref?.current) return null;

      const container = ref.current;
      const containerRect = container.getBoundingClientRect();

      // Find first message that's at least 50% visible
      for (let i = 0; i < allMessages.length; i++) {
        const msg = allMessages[i];
        if (typeof msg === 'object') {
          const msgElement = container.querySelector(
            `[data-key="${msg?.message?._id}"]`
          ) as HTMLElement;

          if (msgElement) {
            const msgRect = msgElement.getBoundingClientRect();
            const visibleHeight =
              Math.min(msgRect.bottom, containerRect.bottom) -
              Math.max(msgRect.top, containerRect.top);
            const msgHeight = msgRect.height;

            // If at least 50% visible
            if (visibleHeight > msgHeight * 0.5) {
              return msg?.message?._id || null;
            }
          }
        }
      }
      return null;
    };

    const navigateToNextMessage = () => {
      let currentIndex = -1;

      // If no message is focused, start from first visible message
      if (!focusedMessage) {
        const firstVisible = getFirstVisibleMessage();
        if (firstVisible) {
          currentIndex = allMessages.findIndex(
            (msg) =>
              typeof msg === 'object' && msg?.message?._id === firstVisible
          );
        } else {
          // If can't find visible, start from first message
          currentIndex = -1;
        }
      } else {
        currentIndex = allMessages.findIndex(
          (msg) =>
            typeof msg === 'object' && msg?.message?._id === focusedMessage
        );
      }

      // Find next non-string message
      for (let i = currentIndex + 1; i < allMessages.length; i++) {
        const nextMsg = allMessages[i];
        if (typeof nextMsg === 'object') {
          setFocusedMessage(nextMsg?.message?._id || null);
          scrollToItem(nextMsg?.message?._id || '');
          return;
        }
      }

      // If reached end, do nothing or loop to beginning
      console.log('Reached last message');
    };

    const navigateToPreviousMessage = () => {
      let currentIndex = -1;

      // If no message is focused, start from first visible message
      if (!focusedMessage) {
        const firstVisible = getFirstVisibleMessage();
        if (firstVisible) {
          currentIndex = allMessages.findIndex(
            (msg) =>
              typeof msg === 'object' && msg?.message?._id === firstVisible
          );
        } else {
          // If can't find visible, start from last message
          currentIndex = allMessages.length;
        }
      } else {
        currentIndex = allMessages.findIndex(
          (msg) =>
            typeof msg === 'object' && msg?.message?._id === focusedMessage
        );
      }

      // Find previous non-string message
      for (let i = currentIndex - 1; i >= 0; i--) {
        const prevMsg = allMessages[i];
        if (typeof prevMsg === 'object') {
          setFocusedMessage(prevMsg?.message?._id || null);
          scrollToItem(prevMsg?.message?._id || '');
          return;
        }
      }

      // If reached beginning, do nothing or loop to end
      console.log('Reached first message');
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    allMessages,
    focusedMessage,
    showGroupMessages,
    scrollToItem,
    listRef,
    listRefGroupMessages,
  ]);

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
  };

  useEffect(() => {
    if (goToBottom) scrollToBottom();
    if (prevChannelId !== channelId) scrollToBottom();
    if (isJtbdTourActive) scrollToBottom();
    if (!scrolledBottom) return;
    if (hasNewMessages) scrollToBottom();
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
    if (loadMoreGroupMessages && !fetchingGroupMessages) {
      (async () => {
        fetchGroupMessagesHistory();
        setLoadMoreGroupMessages(false);
      })();
    }
  }, [loadMoreGroupMessages, fetchingGroupMessages, fetchGroupMessagesHistory]);

  // Only trigger auto-load if handleScroll cannot trigger (i.e., no scroll possible)
  useEffect(() => {
    if (
      !showGroupMessages &&
      listRef?.current &&
      !fetchingMessages &&
      !loadMore
    ) {
      const { scrollHeight, clientHeight } = listRef.current;
      // If not scrollable, and the lastItemRef is also in view (handleScroll cannot trigger)
      const lastItemVisible =
        lastItemRef?.current && elementInViewport(lastItemRef.current);
      if (
        scrollHeight <= clientHeight &&
        allMessages.length > 0 &&
        lastItemVisible
      ) {
        setLoadMore(true);
      }
    }
  }, [messages, showGroupMessages, fetchingMessages, loadMore, allMessages]);

  return (
    <div className="pn-msg-list">
      <UnreadCountBubble
        unreadMessages={unreadMessages}
        scrollToBottom={!showGroupMessages ? scrollToBottom : () => {}}
      />
      {!fetchingMessages && isEmpty(groupedMessages) ? (
        <EmptyConversationView />
      ) : fetchingMessages && isEmpty(groupedMessages) ? (
        <div className="pn-msg-list-loading">
          <p style={chatStyles.fontSemiBold16Secondary}>
            {'Loading messages...'}
          </p>
        </div>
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
              (chatActionDrawer?.type === ChatActionType?.TAG_MANAGEMENT ||
                chatActionDrawer?.type === ChatActionType?.ADD_TAGS)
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
            if (typeof item === 'string') {
              return (
                <div
                  key={item}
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
