import {
  COMMS_SVGS,
  useMessageListCore,
  usePrevious,
} from '@zonofi/communication-components';
import _ from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import backgroundImage from './chat-bg-image.svg';
import './message-list.scss';
import { MessageItem } from '../message-item';
import { displayDateTime } from '@zonofi/comms-helpers';
import {
  MessageEnvelope,
  dispatch,
  getIsScrollToBottom,
  getWorkspaceTimezone,
  updateScrollToBottom,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatSkeleton, ThemeContext } from '@zonofi/shared';
import { WelcomeMessage } from './welcome-message';
import { useLocation } from 'react-router-dom';

export type MessageListProps = {
  addCustomerModal?: () => void;
};

export const MessageList: React.FC<MessageListProps> = ({
  addCustomerModal,
}) => {
  const {
    channel,
    fetchHistory,
    fetchingMessages,
    messages,
    prevChannel,
    prevMessages,
    pubnub,
    scrolledBottom,
    setScrolledBottom,
    setUnreadMessages,
    unreadMessages,
    initMessagesLoaded,
    isThread,
    addReaction,
    removeReaction,
  } = useMessageListCore({ isZoey: false });

  const location = useLocation();
  const { theme } = React.useContext(ThemeContext);

  const listRef = useRef<HTMLDivElement>(null);

  const [loadMore, setLoadMore] = useState(false);

  const timeZone = useAppSelector(getWorkspaceTimezone);
  const newMessageSent = useAppSelector(getIsScrollToBottom);

  const entityIsChannels = location.pathname.split('/')[2] === 'communication';
  const entityName = entityIsChannels ? 'Channel' : 'Thread';

  const lastMessageUniqueReactions = Object.keys(
    messages.slice(-1)[0]?.actions?.['reaction'] || {}
  );
  const prevLastMessageUniqueReactions = usePrevious(
    lastMessageUniqueReactions
  );

  async function fetchMoreHistory() {
    await fetchHistory();
    setLoadMore(false);
  }

  useEffect(() => {
    if (!loadMore || !initMessagesLoaded[channel]) return;
    fetchMoreHistory();
  }, [initMessagesLoaded, channel, loadMore]);

  const groupedMessages = [...messages]
    .reverse()
    .reduce((acc: Record<string, MessageEnvelope[]>, message) => {
      const date = new Date(
        Number(message.timetoken) / 10000
      ).toLocaleDateString('en-US', timeZone ? { timeZone } : {});
      const dateKey = new Date(date).getTime() + '0000';
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(message);
      return acc;
    }, {});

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

  const updateMetaData = async () => {
    if (!_.isEmpty(channel) && !_.isEmpty(channel))
      try {
        const response = await pubnub.objects.getMemberships({
          uuid: pubnub.getUUID(),
          filter: `channel.id == "${channel}"`,
          include: { customFields: true },
        });

        const currentMetadata = response.data[0];
        currentMetadata.custom = currentMetadata?.custom || {};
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
    if (prevChannel !== channel || prevMessages?.length !== messages.length)
      updateMetaData();
  }, [messages?.length, prevMessages?.length]);

  useEffect(() => {
    if (newMessageSent) {
      scrollToBottom();
      dispatch(updateScrollToBottom(false));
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
    messages.length,
    newMessageSent,
    prevChannel,
    prevMessages?.length,
    scrolledBottom,
  ]);

  const scrollToItem = (key: string) => {
    const item = listRef.current.querySelector(`[data-key="${key}"]`);
    if (item) {
      item.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      style={{
        backgroundImage: _.isEmpty(channel) ? null : `url(${backgroundImage})`,
        backgroundRepeat: 'repeat',
        backgroundColor: _.isEmpty(channel) ? '#fff' : '#FCF9F3',
      }}
      className="pn-msg-list"
    >
      {_.isEmpty(channel) ? (
        <div
          className="pn-msg__empty comms-font-size-medium"
          style={theme.fontConfig.regular}
        >
          Please select a {entityName}
        </div>
      ) : (
        !isThread &&
        !fetchingMessages &&
        messages.length === 0 && (
          <WelcomeMessage addCustomerModal={addCustomerModal} />
        )
      )}
      {/* {!_.isEmpty(channel) && !paginationEnd && loadMore && <ChatSkeleton />} */}
      {unreadMessages > 0 && (
        <div
          className="pn-msg-list__unread"
          onClick={() => scrollToBottom()}
          style={theme.fontConfig.regular}
        >
          {unreadMessages} new message{unreadMessages > 1 ? 's' : ''}{' '}
          <COMMS_SVGS.ArrowDownIcon />
        </div>
      )}
      {!_.isEmpty(channel) && (
        <div
          ref={listRef}
          className="pn-msg-list-scroller"
          onScroll={handleScroll}
        >
          {Object.keys(groupedMessages).map((date) => (
            <React.Fragment key={date}>
              {groupedMessages[date].map((message, index) => (
                <React.Fragment key={message.timetoken}>
                  <MessageItem
                    envelope={message}
                    allowActions={true}
                    scrollToItem={scrollToItem}
                  />
                  {index === groupedMessages[date].length - 1 && (
                    <div className="dateSeparator">
                      <div className="dateSeparator__line" />
                      <div className="dateSeparator__text">
                        {displayDateTime(date, 'date')}
                      </div>
                      <div className="dateSeparator__line" />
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
