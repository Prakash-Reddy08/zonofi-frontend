import React, {
  FC,
  ReactElement,
  UIEvent,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import {
  COMMS_SVGS,
  CommonMessageListProps,
  isOwnMessage,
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
import { getWorkspaceTimezone, useAppSelector } from '@zonofi/seller-rtk-store';
import { MessageItem } from '../message-item';
import { ThemeContext } from '@zonofi/shared';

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
  const { addCustomerModal, onScroll, fetchMessages } = props;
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
  } = useMessageListCore(props);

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
    if (!_.isEmpty(channel)) {
      if (isBottomVisible) {
        setUnreadMessages(0);
      }
      messages.length > 0 && updateMetaData();
      setScrolledBottom(isBottomVisible);
    }
  }, [isBottomVisible, messages, pubnub, channel]);

  useEffect(() => {
    if (scrolledBottom && mutationEntry?.addedNodes?.length) scrollToBottom();
  }, [mutationEntry, scrollToBottom, scrolledBottom]);

  useEffect(() => {
    if (scrolledBottom && resizeEntry) scrollToBottom();
  }, [resizeEntry, scrollToBottom, scrolledBottom]);

  useEffect(() => {
    const lastMessage = messages?.[messages?.length - 1];
    if (!scrolledBottom)
      if (
        prevMessages?.length !== messages.length &&
        isOwnMessage(lastMessage?.message?.sId)
      )
        scrollToBottom();
      else return;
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
    prevChannel,
    prevLastMessageUniqueReactions?.length,
    prevMessages?.length,
    scrollToBottom,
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

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        // backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
        backgroundColor: '#FCF9F3',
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

      <div className="pn-msg-list-scroller" onScroll={onScroll} ref={listRef}>
        <span ref={spinnerRef} className="pn-msg-list__spinner">
          {!!fetchMessages && !_.isEmpty(channel) && !paginationEnd && (
            <COMMS_SVGS.SpinnerIcon />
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
            {!isThread &&
              (!fetchMessages || !fetchingMessages) &&
              messages.length === 0 && (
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

const MessageListItem = React.memo(MessageItem, (prev, next) => {
  if (prev.envelope.timetoken !== next.envelope.timetoken) return false;
  if (!isEqual(prev.envelope.actions, next.envelope.actions)) return false;

  return true;
});
