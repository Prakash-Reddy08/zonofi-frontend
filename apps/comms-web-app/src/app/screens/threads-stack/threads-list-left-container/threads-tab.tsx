import React from 'react';
import {
  ChannelMetadata,
  Theme,
  ThemeContext,
  colors,
  globalStyles,
  titleTruncate,
} from '@zonofi/shared';
import {
  dispatch,
  getCurrentChannelId,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateIsCreateNewThread,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { displayDateTime } from '@zonofi/comms-helpers';
import { Avatar } from '@zonofi/communication-chats-stack';
import './styles.css';

interface ThreadTab extends ChannelMetadata {
  unreadCount: number;
}

interface IThreadsTab {
  tab: ThreadTab;
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  text: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    color: theme.text.tertiary,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
  },
  dateTimeText: {
    ...theme.fontConfig.regular,
    fontSize: 10,
    color: 'black',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
    borderRadius: 2,
    padding: '2px 6px 2px 6px',
    backgroundColor: '#DBE1EA',
  },
  textBlack: {
    ...theme.fontConfig.regular,
    fontSize: 14,
    color: 'black',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
  },
  container: {
    display: 'flex',
    ...globalStyles.flexRow,
    // borderRadius: 4,
    cursor: 'pointer',
    paddingInline: 4,
    paddingBlock: 12,
    // borderBottom: '1px #BFC0C2 solid',
  },
  unreadCount: {
    ...theme.fontConfig.semiBold,
    color: '#FFFFFF',
    fontSize: 10,
    backgroundColor: '#4481b4',
    borderRadius: 12,
    paddingLeft: 4,
    paddingRight: 4,
    paddingTop: 1,
    paddingBottom: 1,
    marginLeft: 4,
    marginRight: 4,
    width: 16,
    height: 14,
    textAlign: 'center',
  },
});

export const ThreadsTab: React.FC<IThreadsTab> = ({ tab }) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const currentThread = useAppSelector(getCurrentChannelId);
  const [getChannelDetails] = useLazyGetChannelDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const onPress = () => {
    const threadId = tab.id;
    dispatch(updateIsCreateNewThread(false));
    dispatch(updateCurrentChannel(threadId));
    dispatch(updateUnreadMessageCount({ [threadId]: { count: 0 } }));
    getChannelDetails({
      channelId: threadId,
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });
  };

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: currentThread === tab.id ? '#ECF0F5' : 'transparent',
        borderRight: currentThread === tab.id ? '#4481B4 solid 4px' : null,
      }}
      onClick={onPress}
    >
      <Avatar
        title={tab.channelName || tab.description || tab.id}
        id={tab.id}
        size={'small'}
      />
      <div
        style={{
          display: 'flex',
          ...globalStyles.flexColumn,
          ...globalStyles.flex1,
          marginRight: 11,
        }}
      >
        <div
          style={{
            display: 'flex',
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
          }}
        >
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.alignItemsCenter,
            }}
          >
            <div style={styles.textBlack}>
              {titleTruncate(tab.channelName || tab.description, 15)}
            </div>
            {tab.unreadCount > 0 && (
              <div style={styles.unreadCount}>{tab.unreadCount}</div>
            )}
          </div>
          {/* <div style={styles.text}>
            {displayDateTime(tab.latestMessageTimeToken || '0', 'short')}
          </div> */}
        </div>

        <div
          style={{
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            ...globalStyles.displayFlex,
          }}
        >
          {/* <div style={styles.text}>{tab.description || ''}</div> */}
          <div style={{ ...styles.text, fontSize: 12 }}>
            {titleTruncate(tab.latestMessage || '', 20)}
          </div>
          <div style={styles.dateTimeText}>
            {displayDateTime(tab.latestMessageTimeToken || '0', 'short')}
          </div>
        </div>
      </div>
    </div>
  );
};
