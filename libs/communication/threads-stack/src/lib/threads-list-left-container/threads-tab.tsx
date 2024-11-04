import React, { useMemo } from 'react';
import { ThemeContext } from '@zonofi/shared';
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
} from '@zonofi/seller-rtk-store';
import './styles.scss';
// import { ListItem, ListItemButton } from '@mui/material';
import 'react-pulse-dot/dist/index.css';
import { displayDateTime } from '@zonofi/common';
import { Avatar } from '@zonofi/chats-web';
import { useGetChannelDetails, ChatSVGS } from '@zonofi/chats-common';
import { isUndefined } from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import Popup from 'reactjs-popup';

interface IThreadsTab {
  tab: ChannelDetails;
  fromActivites?: boolean;
}

const getIssueThreadAvatar = (type?: IssueTransactionType) => {
  if (isUndefined(type)) {
    return COMMS_SVGS.ChatAvatarGeneral;
  }
  const avatarMap: Record<IssueTransactionType, string> = {
    [IssueTransactionType.DISPATCH]: COMMS_SVGS.ChatAvatarDispatch,
    [IssueTransactionType.INVOICE]: COMMS_SVGS.ChatAvatarInvoice,
    [IssueTransactionType.ORDER]: COMMS_SVGS.ChatAvatarOrder,
    [IssueTransactionType.PAYMENT]: COMMS_SVGS.ChatAvatarPayment,
  };
  return avatarMap[type] || COMMS_SVGS.ChatAvatarGeneral;
};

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

export const ThreadsTab: React.FC<IThreadsTab> = ({
  tab,
  fromActivites = false,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const currentThread = useAppSelector(getCurrentChannelId);
  const { getChannelDetails } = useGetChannelDetails({});
  const threadTab = useAppSelector(getThreadTabNavigationValue);
  const activeTheadTab = fromActivites
    ? ChannelTypeEnum.ISSUETHREAD
    : threadTab;

  const onPress = () => {
    const pressStartTime = performance.now();
    console.log('onPress onPress onPress', pressStartTime);
    const threadId = tab.id;
    dispatch(closeChatActionDrawer());
    getChannelDetails(threadId);
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };
  const unreadMessages = useMemo(
    () => Boolean(tab?.unreadCount > 0),
    [tab?.unreadCount]
  );


  React.useEffect(() => {
    if (tab?.id === currentThread) {
      const valueIsChangedNow = performance.now();
      console.log(
        'onPress onPress onPress',
        valueIsChangedNow,
        'valueIsChangedNow'
      );
    }
  }, [tab]);

  return (
    <div
      onClick={onPress}
      className={`threads-tab-list-item ${
        tab?.id === currentThread ? 'selected' : ''
      }`}
      style={{
        padding: 0,
        cursor: 'pointer',
        display: 'block',
        width: '100%',
      }}
      key={tab.id}
    >
      <div
        className="item-container"
        style={{
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          textAlign: 'left',
          position: 'relative',
          transition: 'background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
          minWidth: 0,
        }}
      >
        {activeTheadTab !== ChannelTypeEnum.ISSUETHREAD ? (
          <Avatar
            title={tab.channelName || tab.description || tab.id}
            id={tab.id}
            size={'small'}
          />
        ) : (
          <img
            src={getIssueThreadAvatar(tab?.transactionType)}
            alt={`${tab?.transactionType} avatar`}
            className="threads-tab-issue-thread-avatar"
          />
        )}
        <div className="contents-column">
          <div className="contents-row">
            <div className="contents-column">
              <div
                style={{
                  ...(unreadMessages
                    ? theme.fontConfig.semiBoldRegFW
                    : theme.fontConfig.regular),
                  color: theme.text.primary,
                }}
                className="comms-font-size-regular thread-title text-ellipsis"
              >
                {tab?.channelName || tab.description}
                {tab?.optedOut && <ChatSVGS.Unsubscribe color="#DD360C" />}
              </div>
              {activeTheadTab === ChannelTypeEnum.ISSUETHREAD && (
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    color: theme.text.tertiary,
                  }}
                  className="comms-font-size-small thread-description text-ellipsis"
                >
                  {tab?.companyName ?? '-'}
                </div>
              )}
            </div>
            {unreadMessages && (
              <div
                style={{
                  ...theme.fontConfig.semiBold,
                  backgroundColor: theme.secondary,
                }}
                className="comms-font-size-small unread-count"
              >
                {tab.unreadCount}
              </div>
            )}
          </div>
          <div className="contents-row">
            <div
              style={{
                ...theme.fontConfig.regular,
                color: theme.text.tertiary,
              }}
              className="comms-font-size-small thread-description text-ellipsis"
            >
              {tab.latestMessage || 'No message avaiable'}
            </div>
            <div
              style={{
                ...theme.fontConfig.regular,
                color: unreadMessages ? theme.secondary : theme.text.tertiary,
              }}
              className="comms-font-size-small thread-description"
            >
              {displayDateTime(tab.latestMessageTimeToken || '0', 'short')}
            </div>
          </div>
          {(tab.threadTags || [])?.length > 0 && (
            <div className="tags-list">
              {(tab.threadTags || []).slice(0, 2).map((item, index) => (
                <ThreadTag {...item} key={index} />
              ))}
              <MoreThreadsTags tags={(tab.threadTags || [])?.slice(2)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
