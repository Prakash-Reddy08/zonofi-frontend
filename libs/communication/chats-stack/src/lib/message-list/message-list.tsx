import React, {
  FC,
  ReactElement,
  UIEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  COMMS_SVGS,
  CommonMessageListProps,
  useMessageListCore,
  usePrevious,
} from '@zonofi/communication-components';
import backgroundImage from './chat-bg-image.svg';
import {
  useIntersectionObserver,
  useMutationObserver,
  useResizeObserver,
} from '../helpers';
import { EmojiPickerElementProps } from '../types';
import './message-list.scss';
import { WelcomeMessage } from './welcome-message';
import _, { isEqual } from 'lodash';
import { displayDateTime } from '@zonofi/comms-helpers';
import { useLocation } from 'react-router-dom';
import {
  dispatch,
  getIsScrollToBottom,
  getWorkspaceTimezone,
  updateScrollToBottom,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessageItem } from '../message-item';
import { ChatSkeleton, ThemeContext } from '@zonofi/shared';

export type MessageListProps = CommonMessageListProps & {
  /** Option to pass in a component that will be used for picking message reactions. For more details, refer to the Message Reactions section in the docs. */
  reactionsPicker?: ReactElement<EmojiPickerElementProps>;
  /** Callback run on a list scroll. */
  onScroll?: (event: UIEvent<HTMLDivElement>) => void;
  /** Callback to open Add Customers Modal */
  addCustomerModal?: () => void;
};

/**
 * Fetches historical messages using the scrolling pagination pattern and subscribes to the current
 * channel to stay up to date with new messages.
 *
 * It also displays data in an interactive list, including
 * user names, avatars, the time when a message was sent, and attachments (links, images) and allows to react to
 * messages with emojis and to show those reactions immediately.
 */
export const MessageList: FC<MessageListProps> = (props: MessageListProps) => {
  const { addCustomerModal } = props;
  const {
    channel,
    fetchHistory,
    fetchingMessages,
    messages,
    paginationEnd,
    prevChannel,
    prevMessages,
    pubnub,
    scrolledBottom,
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    initMessagesLoaded,
    isThread,
  } = useMessageListCore();

  const location = useLocation();
  const { theme } = React.useContext(ThemeContext);
  const lastMessageUniqueReactions = Object.keys(
    messages.slice(-1)[0]?.actions?.['reaction'] || {}
  );
  const prevLastMessageUniqueReactions = usePrevious(
    lastMessageUniqueReactions
  );

  const endRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);

  const [lastScrollPosition, setLastScrollPosition] = useState(0);

  const isSpinnerVisible = useIntersectionObserver(spinnerRef)?.isIntersecting;
  const wasSpinnerVisible = usePrevious(isSpinnerVisible);
  const isBottomVisible = useIntersectionObserver(endRef)?.isIntersecting;
  const mutationEntry = useMutationObserver(listRef, { childList: true });
  const resizeEntry = useResizeObserver(listRef);

  const timeZone = useAppSelector(getWorkspaceTimezone);
  const newMessageSent = useAppSelector(getIsScrollToBottom);

  /*
  /* Commands
  */
  const scrollToBottom = useCallback(() => {
    if (!listRef.current) return;
    setScrolledBottom(true);
    listRef.current.scrollTop = listRef.current.scrollHeight;
    setLastScrollPosition(0);
  }, [setScrolledBottom]);

  /**
   * Event handlers
   */

  /**
   * Lifecycle
   */
  useEffect(() => {
    if (
      !isSpinnerVisible ||
      wasSpinnerVisible ||
      !initMessagesLoaded[channel] ||
      fetchingMessages
    )
      return;
    fetchMoreHistory();

    async function fetchMoreHistory() {
      const firstMessage = listRef.current?.querySelector(
        '.dateSeparator' || '.pn-msg'
      ) as HTMLDivElement;
      await fetchHistory();
      if (listRef.current?.scroll)
        if (firstMessage) {
          listRef.current.scrollTop =
            listRef.current.scrollHeight - lastScrollPosition;
        }
    }
  }, [
    isSpinnerVisible,
    wasSpinnerVisible,
    initMessagesLoaded,
    channel,
    fetchingMessages,
  ]);

  const updateMetaData = async () => {
    try {
      const response = await pubnub.objects.getMemberships({
        uuid: pubnub.getUUID(),
        filter: `channel.id == "${channel}"`,
        include: { customFields: true },
      });

      const currentMetadata = response.data[0];

      currentMetadata.custom = currentMetadata.custom || {};
      currentMetadata.custom['last_message_time_token'] = Date.now() + '0000';

      pubnub.objects.setMemberships({
        uuid: pubnub.getUUID(),
        channels: [
          {
            id: channel,
            custom: currentMetadata.custom,
          },
        ],
      });
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!_.isEmpty(channel)) {
      if (isBottomVisible) {
        setUnreadMessages(0);
      }
      messages.length > 0 && updateMetaData();
      setScrolledBottom(isBottomVisible);
    }
  }, [isBottomVisible, messages, channel]);

  useEffect(() => {
    if (scrolledBottom && mutationEntry?.addedNodes?.length) scrollToBottom();
  }, [mutationEntry, scrolledBottom]);

  useEffect(() => {
    if (scrolledBottom && resizeEntry) scrollToBottom();
  }, [resizeEntry, scrolledBottom]);

  useEffect(() => {
    if (newMessageSent) {
      dispatch(updateScrollToBottom(false));
      scrollToBottom();
    }
    if (!scrolledBottom) return;
    if (prevMessages?.length !== messages.length) scrollToBottom();
    if (prevChannel !== channel) scrollToBottom();
    if (
      lastMessageUniqueReactions.length !==
      prevLastMessageUniqueReactions?.length
    )
      scrollToBottom();
  }, [
    channel,
    lastMessageUniqueReactions.length,
    messages,
    newMessageSent,
    prevChannel,
    prevLastMessageUniqueReactions?.length,
    prevMessages?.length,
    scrolledBottom,
  ]);

  const groupedMessages = messages.reduce((acc, message) => {
    const date = new Date(Number(message.timetoken) / 10000).toLocaleDateString(
      'en-US',
      timeZone ? { timeZone } : {}
    );
    const dateKey = new Date(date).getTime() + '0000';
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    const mes = { ...message, isFirstOfDate: acc[dateKey].length === 0 };
    acc[dateKey].push(mes);
    return acc;
  }, {});

  const entityIsChannels = location.pathname.split('/')[2] === 'communication';
  const entityName = entityIsChannels ? 'Channel' : 'Thread';

  const handleScroll = () => {
    if (listRef.current) {
      setLastScrollPosition(
        listRef.current.scrollHeight - listRef.current.scrollTop
      );
    }
  };

  console.log(groupedMessages, messages, 'groupedMessages');

  return (
    <div
      style={{
        backgroundImage: _.isEmpty(channel) ? null : `url(${backgroundImage})`,
        // backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
        backgroundColor: _.isEmpty(channel) ? '#fff' : '#FCF9F3',
        // backgroundSize: 'cover',
      }}
      className={`pn-msg-list`}
    >
      {unreadMessages > 0 && (
        <div className="pn-msg-list__unread" onClick={() => scrollToBottom()}>
          {unreadMessages} new message{unreadMessages > 1 ? 's' : ''}{' '}
          <COMMS_SVGS.ArrowDownIcon />
        </div>
      )}

      <div
        className="pn-msg-list-scroller"
        onScroll={handleScroll}
        ref={listRef}
      >
        <span ref={spinnerRef} className="pn-msg-list__spinner">
          {!_.isEmpty(channel) && !paginationEnd && fetchingMessages && (
            // <COMMS_SVGS.SpinnerIcon />
            <ChatSkeleton />
          )}
        </span>
        {_.isEmpty(channel) ? (
          <div
            className="pn-msg__empty comms-font-size-medium"
            style={theme.fontConfig.regular}
          >
            Please select a {entityName}
          </div>
        ) : (
          <>
            <div className="pn-msg-list__spacer" />
            {!isThread && !fetchingMessages && messages.length === 0 && (
              <WelcomeMessage addCustomerModal={addCustomerModal} />
            )}
            {Object.keys(groupedMessages).map((date) => (
              <React.Fragment key={date}>
                {groupedMessages[date].map((message) => (
                  <React.Fragment key={message.timetoken}>
                    {message.isFirstOfDate && (
                      <div className="dateSeparator">
                        <div className="dateSeparator__line" />
                        <div className="dateSeparator__text">
                          {displayDateTime(date, 'date')}
                        </div>
                        <div className="dateSeparator__line" />
                      </div>
                    )}
                    <MessageListItem
                      envelope={message}
                      scrollToBottom={scrollToBottom}
                      allowActions={true}
                    />
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </>
        )}

        <div className="pn-msg-list__bottom-ref">
          <div ref={endRef}></div>
        </div>
      </div>
    </div>
  );
};

const MessageListItem = MessageItem;
// React.memo(MessageItem, (prev, next) => {
// if (prev.envelope.timetoken !== next.envelope.timetoken) return false;
// if (!isEqual(prev.envelope.actions, next.envelope.actions)) return false;

// return true;
// });
