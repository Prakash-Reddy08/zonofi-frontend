import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CustomAvatar from '../thread-item-avatar/thread-item-avatar';
import moment from 'moment-timezone';
import { colors, imageTitle } from '@zonofi/shared';
import {
  dispatch,
  selectChatChannelId,
  Thread,
} from '@zonofi/seller-rtk-store';

interface ThreadListItemProps {
  thread: Thread;
}

const ThreadListItem: React.FC<ThreadListItemProps> = ({ thread }) => {
  const renderThreadName = () => {
    return (
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[
          styles.threadNameTextStyle,

          {
            color: colors.white.color,
          },
        ]}
      >
        {thread?.channelName ?? 'Unknown'}
      </Text>
    );
  };

  const renderTimer = () => {
    if (thread && thread.latestMessageTime) {
      const timeFormated = +thread.latestMessageTime;

      const realDate = moment(timeFormated).format('hh:mm A');
      return realDate;
    }
  };

  return (
    <TouchableOpacity
      onPress={() => {
        dispatch(selectChatChannelId(thread?.id));
      }}
    >
      <View style={styles.customerAvtarStyles}>
        <CustomAvatar
          style={styles.imageStyle}
          userName={thread?.channelName ?? 'N'}
          title={imageTitle(thread?.channelName ?? 'N', 1)}
          source={''}
        />
      </View>

      {thread && (
        <View style={styles.mainContainerView}>
          <View
            style={{
              paddingTop: 2,
              flexDirection: 'row',
            }}
          >
            {renderThreadName()}
          </View>
        </View>
      )}
      <View style={styles.unreadMessageCountViewStyle}>
        <Text
          style={[
            thread.unreadMessageCount && thread.unreadMessageCount > 0
              ? styles.renderTimerStylesWithUnreadCount
              : styles.renderTimerStylesWithouUnreadCount,
          ]}
        >
          {renderTimer()}
        </Text>
        {thread?.unreadMessageCount && thread?.unreadMessageCount > 0 && (
          <View style={styles.unreadMsgCountView}>
            <Text>{thread?.unreadMessageCount}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: '10rem',
    paddingBottom: '5rem',
    marginTop: '3rem',
    alignItems: 'center',
    height: 60,
  },
  mainitemThread: {
    paddingVertical: '4rem',
    width: 290,
    height: 52,
    flexDirection: 'row',
  },
  imageStyle: {
    width: '43rem',
    height: '42rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '72rem',
  },
  unreadMsgCountView: {
    width: '21rem',
    height: '20rem',
    backgroundColor: '#64C280',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12rem',
    borderWidth: 0.5,
    margin: 'left',
    marginTop: 3,
  },
  threadNameStyle: {
    flexDirection: 'row',
    width: '60%',
    height: 42,
  },
  textDescriptionStyle: {
    marginLeft: '3%',
    font: 'normal normal normal 12px Fira Sans',
    marginTop: 3.3,
  },
  mainContainerView: {
    flexDirection: 'row',
    width: '56%',
    height: 42,
    // flexDirection: 'column',
  },
  customerAvtarStyles: {
    width: '20%',
    marginLeft: '3%',
  },
  threadNameTextStyle: {
    font: 'normal normal medium 14px/21px Fira Sans',
    width: '94.2%',
    marginLeft: '3%',
  },
  renderTimerStylesWithouUnreadCount: {
    fontSize: 9,
    color: '#9295A5',
    marginTop: 5,
    opacity: 0.5,
  },
  renderTimerStylesWithUnreadCount: {
    fontSize: 9,
    marginTop: 5,
    color: 'white',
    opacity: 1,
    font: 'normal normal normal 10px Fira Sans',
  },
  unreadMessageCountViewStyle: {
    width: '15.5%',
    height: 42,
    marginLeft: '2%',
    // alignItems: 'left',
    alignItems: 'flex-end',
  },
});
export default ThreadListItem;
