// @ts-nocheck
import React, { useEffect } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { AnalyticsService, imageTitle } from '@zonofi/seller-helpers';
import CustomAvatar from './Avtar';

// removed seller store

// import {
//   threadOperations,
//   unreadMessegeCountThread,
// } from '@zonofi/seller-store';
//todo
import moment from 'moment-timezone';

const ThreadsItem = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { fontSize } = theme;
  const { onChannelPress, threadObj, channelID } = props;
  //@ts-ignore
  // const threadInfo = threadOperations.getThreadsById(threadObj.id);
  // let usersInChannel = threadInfo
  //   ? //@ts-ignore
  //     threadInfo?.members?.map((el) => el?.user?.firstName)
  //   : [];
  //@ts-ignore
  let titleFontstyle = theme.fontSize.h4;

  const renderThreadName = () => {
    return (
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[
          theme.fonts.semiBold,
          styles.threadNameTextStyle,
          fontSize.p1,
          {
            color: theme.colors.white,
          },
        ]}
      >
        {threadObj?.channelName ?? 'Unknown'}
      </Text>
    );
  };

  const renderTimer = () => {
    if (threadObj && threadObj.latestMessageTime) {
      let timeFormated = +threadObj.latestMessageTime;

      const realDate = moment(timeFormated).format('hh:mm A');
      return realDate;
    }
  };

  // useEffect(() => {
  //   unreadMessegeCountThread();
  // }, [threadObj?.unreadMessageCount]);

  return (
    <TouchableOpacity
      style={[
        styles.mainitemThread,
        channelID === threadObj?.id && {
          background: ' #1A1B23 0% 0% no-repeat padding-box',
          opacity: 1,
        },
      ]}
      onPress={() => {
        // AnalyticsService.logEvent({
        //   category: 'Channels',
        //   action: `${usersInChannel}_chat_channel_open`,
        // });
        // if (threadObj?.id) {
        //   onChannelPress(threadObj);
        // }
      }}
    >
      <View style={styles.customerAvtarStyles}>
        <CustomAvatar
          style={styles.imageStyle}
          userName={threadObj?.channelName ?? 'N'}
          title={imageTitle(threadObj?.channelName ?? 'N', 1)}
          source={''}
          titleStyle={[titleFontstyle, theme.fonts.semiBold]}
        />
      </View>

      {threadObj && (
        <View
          numberOfLines={1}
          ellipsizeMode="tail"
          style={styles.mainContainerView}
        >
          <View
            style={{
              paddingTop: 2,
              flexDirection: 'row',
            }}
          >
            {renderThreadName()}
          </View>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              fontSize.p1,
              styles.textDescriptionStyle,
              {
                color: theme.colors.textColor2,
              },
            ]}
          >
            {threadObj?.textMessage ?? threadObj?.description}
          </Text>
        </View>
      )}
      <View style={styles.unreadMessageCountViewStyle}>
        <Text
          style={[
            threadObj.unreadMessageCount > 0
              ? styles.renderTimerStylesWithUnreadCount
              : styles.renderTimerStylesWithouUnreadCount,
          ]}
        >
          {renderTimer()}
        </Text>
        {threadObj?.unreadMessageCount > 0 && (
          <View style={styles.unreadMsgCountView}>
            <Text
              style={[
                theme.fonts.bold,
                theme.fontSize.p0,
                {
                  color: theme.colors.white,
                },
              ]}
            >
              {threadObj?.unreadMessageCount}
            </Text>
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

export default ThreadsItem;
