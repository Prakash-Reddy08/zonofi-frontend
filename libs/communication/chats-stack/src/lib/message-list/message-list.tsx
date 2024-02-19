import React, {
  FC,
  ReactElement,
  UIEvent,
  cloneElement,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import {
  COMMS_SVGS,
  CommonMessageListProps,
  useMessageListCore,
  usePrevious,
} from '@zonofi/communication-components';
import backgroundImage from './chat_bg_image.png';
import {
  useOuterClick,
  useIntersectionObserver,
  useMutationObserver,
  useResizeObserver,
} from '../helpers';
import { EmojiPickerElementProps } from '../types';
import { MessageListItem } from './message-item';
import './message-list.scss';
import { WelcomeMessage } from './welcome-message';
import _ from 'lodash';
import { displayDateTime } from '@zonofi/comms-helpers';
import Icon from 'react-native-easy-icon';
import { useLocation } from 'react-router-dom';
import { getWorkspaceTimezone, useAppSelector } from '@zonofi/seller-rtk-store';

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
  const {
    addReaction,
    channel,
    emojiPickerShown,
    fetchHistory,
    fetchingMessages,
    getTime,
    getUser,
    messages,
    paginationEnd,
    prevChannel,
    prevMessages,
    pubnub,
    reactingToMessage,
    removeReaction,
    scrolledBottom,
    setEmojiPickerShown,
    setReactingToMessage,
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    users,
    initMessagesLoaded,
    isThread,
  } = useMessageListCore(props);

  const location = useLocation();

  const lastMessageUniqueReactions = Object.keys(
    messages.slice(-1)[0]?.actions?.['reaction'] || {}
  );
  const prevLastMessageUniqueReactions = usePrevious(
    lastMessageUniqueReactions
  );

  const endRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const spinnerRef = useRef<HTMLDivElement>(null);
  const pickerRef = useOuterClick(handleCloseReactions);

  const isSpinnerVisible = useIntersectionObserver(spinnerRef)?.isIntersecting;
  const wasSpinnerVisible = usePrevious(isSpinnerVisible);
  const isBottomVisible = useIntersectionObserver(endRef)?.isIntersecting;
  const mutationEntry = useMutationObserver(listRef, { childList: true });
  const resizeEntry = useResizeObserver(listRef);

  const timeZone = useAppSelector(getWorkspaceTimezone);

  /*
  /* Commands
  */
  const scrollToBottom = useCallback(() => {
    if (!listRef.current || !listRef.current.scroll) return;
    setScrolledBottom(true);
    listRef.current.scroll({ top: listRef.current.scrollHeight });
  }, [setScrolledBottom]);

  /**
   * Event handlers
   */
  function handleOpenReactions(event: React.MouseEvent, timetoken) {
    try {
      const pickerEl = pickerRef.current;
      const listEl = listRef.current;
      const listRect = listEl.getBoundingClientRect();
      const buttonRect = (event.target as HTMLElement).getBoundingClientRect();
      let newPickerTopPosition = listEl.scrollTop - listRect.top + buttonRect.y;
      if (newPickerTopPosition + pickerEl.offsetHeight > listEl.scrollHeight) {
        newPickerTopPosition += buttonRect.height;
        newPickerTopPosition -= pickerEl.offsetHeight;
      }
      pickerEl.style.top = `${newPickerTopPosition}px`;
      setReactingToMessage(timetoken);
      setEmojiPickerShown(true);
    } catch (e) {
      console.error(e);
    }
  }

  function handleCloseReactions(event) {
    if ((event.target as Element).closest('.pn-msg__reactions-toggle')) return;
    if (pickerRef.current) pickerRef.current.style.top = '0px';
    setEmojiPickerShown(false);
  }

  function handleEmojiInsertion(emoji: { native: string }) {
    try {
      if (!('native' in emoji)) return;
      addReaction(emoji.native, reactingToMessage);
      setEmojiPickerShown(false);
    } catch (e) {
      console.error(e);
    }
  }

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
      const welcomeMessage = listRef.current?.querySelector(
        '.pn-msg-welcome'
      ) as HTMLDivElement;
      const firstMessage = listRef.current?.querySelector(
        '.pn-msg__dateSeparator' || '.pn-msg'
      ) as HTMLDivElement;
      await fetchHistory();
      if (listRef.current?.scroll)
        if (welcomeMessage) {
          listRef.current?.scroll({ top: welcomeMessage.offsetTop });
        } else if (firstMessage) {
          listRef.current?.scroll({ top: firstMessage.offsetTop });
        }
    }
  }, [
    fetchHistory,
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
    if (isBottomVisible) {
      setUnreadMessages(0);
      messages.length > 0 && updateMetaData();
    }
    setScrolledBottom(isBottomVisible);
  }, [isBottomVisible, setScrolledBottom, setUnreadMessages, messages, pubnub]);

  useEffect(() => {
    if (scrolledBottom && mutationEntry?.addedNodes?.length) scrollToBottom();
  }, [mutationEntry, scrollToBottom, scrolledBottom]);

  useEffect(() => {
    if (scrolledBottom && resizeEntry) scrollToBottom();
  }, [resizeEntry, scrollToBottom, scrolledBottom]);

  useEffect(() => {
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
    messages.length,
    prevChannel,
    prevLastMessageUniqueReactions?.length,
    prevMessages?.length,
    scrollToBottom,
    scrolledBottom,
  ]);

  const messageItemScrollToBottom = () => {
    if (scrolledBottom) {
      scrollToBottom();
    }
  };

  const messageItemProps = {
    addReaction,
    emojiPickerShown,
    getTime,
    getUser,
    handleOpenReactions,
    listProps: {
      bubbleRenderer: props.bubbleRenderer,
      enableReactions: props.enableReactions,
      extraActionsRenderer: props.extraActionsRenderer,
      filter: props.filter,
      messageRenderer: props.messageRenderer,
      reactionsPicker: props.reactionsPicker,
    },
    pubnub,
    reactingToMessage,
    removeReaction,
    scrollToBottom: messageItemScrollToBottom,
    scrolledBottom,
    setEmojiPickerShown,
    users,
  };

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

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
        backgroundSize: 'cover',
      }}
      className={`pn-msg-list pn-msg-list--light`}
    >
      {unreadMessages > 0 && (
        <div className="pn-msg-list__unread" onClick={() => scrollToBottom()}>
          {unreadMessages} new message{unreadMessages > 1 ? 's' : ''}{' '}
          <COMMS_SVGS.ArrowDownIcon />
        </div>
      )}

      <div
        className="pn-msg-list-scroller"
        onScroll={props.onScroll}
        ref={listRef}
      >
        <span ref={spinnerRef} className="pn-msg-list__spinner">
          {!!props.fetchMessages && !_.isEmpty(channel) && !paginationEnd && (
            <COMMS_SVGS.SpinnerIcon />
          )}
        </span>

        {_.isEmpty(channel) ? (
          <div className="pn-msg__empty">Please select a {entityName}</div>
        ) : (
          <>
            <div className="pn-msg-list__spacer" />
            {!isThread &&
              (!props.fetchMessages || !fetchingMessages) &&
              messages.length === 0 && (
                <WelcomeMessage addCustomerModal={props.addCustomerModal} />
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

        {props.reactionsPicker && (
          <div
            className={`pn-msg-list__emoji-picker ${
              !emojiPickerShown && 'pn-msg-list__emoji-picker-hidden'
            }`}
            ref={pickerRef}
          >
            {cloneElement(props.reactionsPicker, {
              onEmojiSelect: handleEmojiInsertion,
            })}
          </div>
        )}
      </div>
    </div>
  );
};

MessageList.defaultProps = {
  enableReactions: false,
  fetchMessages: 0,
};
