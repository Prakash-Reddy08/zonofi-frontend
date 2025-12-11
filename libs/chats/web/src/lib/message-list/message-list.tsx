import React, { useRef, useCallback, useEffect } from 'react';
import { Virtuoso, VirtuosoHandle } from 'react-virtuoso';
import { MessageItem } from '../message-item';
import { UnreadCountBubble } from './unread-count-bubble';
import { EmptyConversationView } from './empty-conversation-view';
import {
  chatStyles,
  MessageListProps,
  useMessageListCore,
} from '@zonofi/chats-common';
import { colors, displayDateTime, MessageEnvelope } from '@zonofi/common';
import {
  ChannelTypeEnum,
  getCurrentChannel,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import './message-list.scss';

interface MessageListWebProps extends MessageListProps {
  footerRef?: React.RefObject<HTMLDivElement | null>;
}

export const MessageList: React.FC<MessageListWebProps> = ({
  channelId: subChannelId,
  footerRef,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const channelId = subChannelId || channel?.id || '';
  const customerId = subChannelId ? undefined : channel?.customerId;
  const loggedInUserType = useGetLoggedInUserType();
  const includeInternalNotes =
    loggedInUserType !== 'distributor' &&
    channel?.type === ChannelTypeEnum.CUSTOMERTHREAD;

  const {
    groupedMessages,
    fetchCombinedHistory,
    fetchingMessages,
    unreadMessages,
    goToBottom,
    toBottom,
  } = useMessageListCore({
    channelId,
    customerId,
    includeInternalNotes,
  });

  const virtuosoRef = useRef<VirtuosoHandle>(null);
  const isInitialLoadRef = useRef(true);

  /** Scroll to bottom (for unread bubble or local message send) */
  const scrollToBottom = useCallback(() => {
    if (groupedMessages.length > 0) {
      virtuosoRef.current?.scrollToIndex({
        index: groupedMessages.length - 1,
        align: 'end',
        behavior: 'smooth',
      });
      toBottom();
    }
  }, [groupedMessages.length, toBottom]);

  /** Scroll to specific message (reply navigation) */
  const scrollToItem = useCallback(
    (messageId: string) => {
      const index = groupedMessages.findIndex(
        (m) =>
          typeof m === 'object' &&
          (m as MessageEnvelope)?.message?._id === messageId
      );
      if (index >= 0) {
        virtuosoRef.current?.scrollToIndex({
          index,
          align: 'center',
          behavior: 'smooth',
        });
      }
    },
    [groupedMessages]
  );

  /** Auto-scroll when "goToBottom" flag is true */
  useEffect(() => {
    if (goToBottom) scrollToBottom();
  }, [goToBottom, scrollToBottom]);

  /** Initial data fetch */
  useEffect(() => {
    if (groupedMessages.length === 0) {
      fetchCombinedHistory();
    }
  }, [fetchCombinedHistory, groupedMessages.length]);

  /** Scroll to bottom on initial load after messages are fetched */
  useEffect(() => {
    if (
      isInitialLoadRef.current &&
      groupedMessages.length > 0 &&
      !fetchingMessages
    ) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        scrollToBottom();
        isInitialLoadRef.current = false;
      }, 100);
    }
  }, [groupedMessages.length, fetchingMessages, scrollToBottom]);

  return (
    <div className="pn-msg-list">
      <UnreadCountBubble
        unreadMessages={unreadMessages}
        scrollToBottom={scrollToBottom}
      />

      <Virtuoso
        ref={virtuosoRef}
        data={groupedMessages}
        className="pn-msg-list-scroller"
        style={{ height: '100%' }}
        // KEY FIXES:
        initialTopMostItemIndex={groupedMessages.length - 1} // Start at bottom
        followOutput={(isAtBottom) => {
          // Auto-scroll to new messages only if user is near bottom
          return isAtBottom ? 'smooth' : false;
        }}
        increaseViewportBy={{ top: 300, bottom: 300 }}
        startReached={fetchCombinedHistory} // Fetch older messages when scrolled to top
        // REMOVED: alignToBottom - this was causing reversed order
        itemContent={(_, item) =>
          typeof item === 'string' ? (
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
          ) : (
            <MessageItem
              key={(item as MessageEnvelope).timetoken}
              envelope={item as MessageEnvelope}
              scrollToItem={scrollToItem}
              footerRef={footerRef}
            />
          )
        }
        components={{
          Header: () =>
            fetchingMessages && groupedMessages.length > 0 ? (
              <div className="pn-msg-list-loading">
                <p style={chatStyles.fontSemiBold16Secondary}>
                  {'Loading older messages...'}
                </p>
              </div>
            ) : null,
          EmptyPlaceholder: () => (
            <div className="pn-msg-list-loading">
              {fetchingMessages ? (
                <p style={chatStyles.fontSemiBold16Secondary}>
                  {'Loading messages...'}
                </p>
              ) : (
                <EmptyConversationView />
              )}
            </div>
          ),
        }}
      />
    </div>
  );
};
