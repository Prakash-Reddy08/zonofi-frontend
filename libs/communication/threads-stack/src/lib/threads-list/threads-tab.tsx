import React, { useEffect, useRef, useMemo } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  dispatch,
  getCurrentChannelId,
  useAppSelector,
  closeChatActionDrawer,
  updateSelectedMessage,
  ChannelDetails,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  IssueTransactionType,
  ThreadTagListItem,
  getChannelUnreadMesssageCount,
  GroupSubTypeEnum,
  GroupTypeEnum,
} from '@zonofi/seller-rtk-store';
import { displayDateTime } from '@zonofi/common';
import { Avatar, IssueAvatarMap } from '@zonofi/chats-web';
import { useGetChannelDetails, ChatSVGS } from '@zonofi/chats-common';
import Popup from 'reactjs-popup';
import { VirtualItem } from '@tanstack/react-virtual';

interface IThreadsTab {
  tab: ChannelDetails;
  virtualItem?: VirtualItem;
  measureElement?: (el: HTMLElement | null) => void;
  fromActivites?: boolean;
}

/* ------------------ Tag Components ------------------ */
const ThreadTag: React.FC<ThreadTagListItem> = ({
  text,
  backgroundColor,
  color,
  icon,
}) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <div
      style={{ backgroundColor, color, ...theme.fontConfig.semiBold }}
      className="comms-font-size-mini thread-tag"
    >
      {icon && <img src={icon} alt="tag-icon" />}
      {text}
    </div>
  );
};

const MoreThreadsTags: React.FC<{ tags: ThreadTagListItem[] }> = ({
  tags = [],
}) => {
  const { theme } = React.useContext(ThemeContext);
  if (tags.length === 0) return null;

  return (
    <Popup
      trigger={
        <div
          className="more-threads-tags-count comms-font-size-mini"
          style={{ ...theme.fontConfig.semiBold, color: theme.text.primary }}
        >
          {`+ ${tags.length}`}
        </div>
      }
      on={['hover']}
      closeOnEscape
      arrow={false}
      arrowStyle={{ display: 'none' }}
      position={['bottom left', 'top left']}
    >
      <div className="more-threads-tags-popup">
        {tags.map((tag, index) => (
          <ThreadTag {...tag} key={index} />
        ))}
      </div>
    </Popup>
  );
};

const ThreadTagsList: React.FC<{ tags: ThreadTagListItem[] }> = ({ tags }) => {
  const moreTags = useMemo(() => (tags || []).slice(2), [tags]);
  return (
    <div className="tags-list">
      {(tags || []).slice(0, 2).map((item, index) => (
        <ThreadTag {...item} key={index} />
      ))}
      {moreTags?.length > 0 && <MoreThreadsTags tags={moreTags} />}
    </div>
  );
};

const UnreadMessageCount: React.FC<{ unreadCount: number }> = ({
  unreadCount,
}) => {
  const { theme } = React.useContext(ThemeContext);
  if (unreadCount === 0) return null;
  return (
    <div
      style={{
        ...theme.fontConfig.semiBold,
        backgroundColor: theme.secondary,
      }}
      className="comms-font-size-small unread-count"
    >
      {unreadCount}
    </div>
  );
};

/* ------------------ Utility ------------------ */
const getSubtypeTag = (
  channelSubType?: string | null
): ThreadTagListItem | null => {
  if (!channelSubType) return null;
  const subtypeMap: Record<
    string,
    { text: string; color: string; backgroundColor: string }
  > = {
    [GroupSubTypeEnum.CUST]: {
      text: 'Customer',
      color: '#00398c',
      backgroundColor: '#E6F0FF',
    },
    [GroupSubTypeEnum.INT]: {
      text: 'Internal',
      color: '#1D8459',
      backgroundColor: '#CCEFE0',
    },
    [GroupSubTypeEnum.MKTG]: {
      text: 'Marketing',
      color: '#370085',
      backgroundColor: '#E3D0FF',
    },
  };
  return subtypeMap[channelSubType] || null;
};

/* ------------------ Thread Row ------------------ */
const TabContents: React.FC<{
  tab: ChannelDetails;
  activeTheadTab: ChannelTypeEnum;
}> = ({ tab }) => {
  const { theme } = React.useContext(ThemeContext);
  const {
    channelName,
    description,
    optedOut,
    type,
    companyName = '-',
    latestMessage = 'No message available',
    latestMessageTimeToken = '0',
    threadTags = [],
    channelSubType,
    customerName,
    customerId,
    id: threadId,
  } = tab || {};

  const unreadMessages = useAppSelector(getChannelUnreadMesssageCount(tab?.id));
  const dateTime = useMemo(
    () => displayDateTime(latestMessageTimeToken, 'short'),
    [latestMessageTimeToken]
  );

  let message, userName;
  try {
    const parsedMessage = JSON.parse(latestMessage);
    if (parsedMessage?.text) {
      message = parsedMessage.text;
      userName = parsedMessage.username;
    }
  } catch {
    message = latestMessage;
    userName = null;
  }

  const subtypeTag = useMemo(
    () =>
      type === ChannelTypeEnum.GROUPTHREAD
        ? getSubtypeTag(channelSubType)
        : null,
    [type, channelSubType]
  );

  return (
    <div className="contents-column">
      {subtypeTag && (
        <div className="tags-list">
          <ThreadTag {...subtypeTag} />
        </div>
      )}
      {channelSubType === GroupSubTypeEnum.CUST && customerName && (
        <div className="thread-customer-name text-ellipsis primary-font-regular">
          <Avatar
            title={channelName || customerName || '#'}
            id={customerId ?? threadId}
            size="x_mini"
          />
          {customerName}
        </div>
      )}
      <div className="contents-row">
        <div className="contents-column">
          <div
            style={{
              ...(unreadMessages
                ? theme.fontConfig.semiBoldRegFW
                : theme.fontConfig.regular),
              color: theme.text.primary,
              fontSize: 16,
            }}
            className="thread-title text-ellipsis"
          >
            {channelName || description || '-'}
            {optedOut && <ChatSVGS.Unsubscribe color="#DD360C" />}
          </div>
          {type === ChannelTypeEnum.ISSUETHREAD && (
            <div
              style={{
                ...theme.fontConfig.regular,
                color: theme.text.tertiary,
              }}
              className="comms-font-size-small thread-description text-ellipsis"
            >
              {companyName}
            </div>
          )}
        </div>
        <UnreadMessageCount unreadCount={unreadMessages} />
      </div>
      <div className="contents-row">
        <div
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.tertiary,
            fontSize: 14,
            lineHeight: '20px',
          }}
          className="thread-description text-ellipsis"
        >
          {userName ? `${userName}: ${message}` : message}
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            color: unreadMessages ? theme.secondary : theme.text.tertiary,
          }}
          className="comms-font-size-small thread-description"
        >
          {dateTime}
        </div>
      </div>
      {threadTags?.length > 0 && <ThreadTagsList tags={threadTags} />}
    </div>
  );
};

/* ------------------ Main Item ------------------ */
const ThreadsTabView: React.FC<IThreadsTab> = ({
  tab,
  fromActivites = false,
  virtualItem,
  measureElement,
}) => {
  const {
    id: threadId,
    channelName,
    description,
    transactionType = IssueTransactionType.UNKNOWN,
    type,
    channelType,
    channelSubType,
  } = tab;

  const currentThread = useAppSelector(getCurrentChannelId);
  const { getChannelDetails } = useGetChannelDetails({});
  const threadTab = useAppSelector(getThreadTabNavigationValue);
  const activeTheadTab = fromActivites
    ? ChannelTypeEnum.ISSUETHREAD
    : threadTab;

  const ref = useRef<HTMLDivElement>(null);

  // 💡 Automatic measurement & resize observation
  useEffect(() => {
    const el = ref.current;
    if (!el || !measureElement) return;

    // initial measure
    measureElement(el);

    // watch for dynamic height changes (hover, selection, tag updates)
    const resizeObserver = new ResizeObserver(() => {
      // small debounce to prevent layout thrash
      clearTimeout((resizeObserver as any)._debounce);
      (resizeObserver as any)._debounce = setTimeout(
        () => measureElement(el),
        50
      );
    });

    resizeObserver.observe(el);
    return () => {
      clearTimeout((resizeObserver as any)._debounce);
      resizeObserver.disconnect();
    };
  }, [measureElement, tab]);

  const onPress = () => {
    dispatch(closeChatActionDrawer());
    getChannelDetails(threadId);
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };

  return (
    <div
      ref={ref}
      data-index={virtualItem?.index}
      data-channel-id={threadId}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        transform: virtualItem
          ? `translateY(${virtualItem.start}px)`
          : undefined,
      }}
      onClick={onPress}
      className={`threads-list-item threads-tab-list-item ${
        threadId === currentThread ? 'selected' : ''
      }`}
    >
      <div className="item-container">
        {type !== ChannelTypeEnum.ISSUETHREAD ? (
          <div className="avatar-with-icon">
            <Avatar
              title={channelName || description || threadId || '#'}
              id={threadId}
              size="small"
              isChannel
              variant={
                channelSubType === GroupSubTypeEnum.CUST ? 'group' : 'user'
              }
            />
            {type !== ChannelTypeEnum.CUSTOMERTHREAD && (
              <div className="avatar-icon-badge">
                <img
                  src={
                    channelSubType === 'THG' || channelSubType === 'BROD'
                      ? SHARED_SVGS.ZotokCircle
                      : ChatSVGS.WhatsappIcon
                  }
                  alt="status"
                />
              </div>
            )}
            {channelType === GroupTypeEnum.WAHA &&
              channelSubType === GroupSubTypeEnum.CUST && (
                <div className="avatar-icon-badge">
                  <img src={ChatSVGS.WhatsappIcon} alt="status" />
                </div>
              )}
          </div>
        ) : (
          <img
            src={IssueAvatarMap?.[transactionType]}
            alt={`${transactionType} avatar`}
            className="threads-tab-issue-thread-avatar"
          />
        )}
        <TabContents tab={tab} activeTheadTab={activeTheadTab} />
      </div>
    </div>
  );
};

export const ThreadsTab = React.memo(ThreadsTabView);
