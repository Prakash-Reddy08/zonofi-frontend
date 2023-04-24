//@ts-nocheck
import React, { useEffect } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import CustomAvatar from '../Web/Avtar';
import { imageTitle, isWeb, AnalyticsService } from '@zonofi/seller-helpers';

// removed seller store

// import {
//   threadOperations,
//   unreadMessegeCountThread,
// } from '@zonofi/seller-store';
//todo
import moment from 'moment-timezone';

const ThreadsItem = (props) => {
  const theme = useTheme();
  const { threadObj, onChannelPress } = props;
  //@ts-ignore
  // const thread = threadOperations.getThreadsById(threadObj.id);
  //@ts-ignore
  // let usersInChannel = thread?.members?.map((el) => el.user.firstName) ?? [];
  //@ts-ignore
  let titleFontstyle = theme.fontSize.h4;
  //@ts-ignore
  let fontSize = isWeb() ? theme.fontSize.p0 : theme.fontSize.p1;
  let unreadMessageCountFontStyle = threadObj?.unreadMessageCount
    ? //@ts-ignore
      theme.fonts.bold
    : theme.fonts.regular;
  let unreadMessageCountFontColor = threadObj?.unreadMessageCount
    ? //@ts-ignore
      theme.colors.white
    : '#9295a5';

  const renderTimer = () => {
    if (threadObj && threadObj.latestMessageTime) {
      let timeFormated = +threadObj.latestMessageTime;
      const realDate = moment(timeFormated).format('hh:mm A');
      return realDate;
    }
  };

  const renderThreadName = () => {
    return (
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        style={[
          //@ts-ignore
          theme.fonts.semiBold,
          styles.titleTextStyle,
          {
            //@ts-ignore
            color: theme.colors.white,
            font: 'normal normal medium 17px Fira Sans',
          },
        ]}
      >
        {threadObj?.channelName ?? 'Unknown'}
      </Text>
    );
  };

  // useEffect(() => {
  //   unreadMessegeCountThread();
  // }, [threadObj.unreadMessageCount]);

  return (
    <TouchableOpacity
      style={styles.itemStyle}
      // onPress={() => {
      //   AnalyticsService.logEvent({
      //     category: 'Channels',
      //     action: `${usersInChannel}_chat_channel_open`,
      //   });
      //   if (threadObj?.id) {
      //     onChannelPress(threadObj && threadObj?.id);
      //   }
      // }}
    >
      <View style={styles.customerAvtarStyles}>
        {/* <CustomAvatar
          style={styles.imageStyle}
          userName={usersInChannel[0] ?? ''}
          title={imageTitle(usersInChannel[0] ?? '', 1)}
          source={''}
          //@ts-ignore
          titleStyle={[titleFontstyle, theme.fonts.semiBold]}
        /> */}
      </View>

      {threadObj && (
        <View style={styles.mainContainerView}>
          <View
            style={{
              paddingTop: 2,
            }}
          >
            {renderThreadName()}
          </View>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              styles.recentTextMessageStyles,
              { font: 'normal normal normal 15px Fira Sans' },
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
        <View style={styles.containerView}>
          {threadObj?.unreadMessageCount > 0 && (
            <View style={styles.unreadMsgCountView}>
              <Text
                style={[
                  //@ts-ignore
                  theme.fonts.bold,
                  //@ts-ignore
                  theme.fontSize.p0,
                  {
                    //@ts-ignore
                    color: theme.colors.white,
                  },
                ]}
              >
                {threadObj?.unreadMessageCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  itemStyle: {
    paddingVertical: '4rem',
    flexDirection: 'row',
    marginTop: 4,
  },
  imageStyle: {
    width: '50rem',
    height: '50rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '72rem',
  },
  unreadMsgCountView: {
    width: '24rem',
    height: '24rem',
    backgroundColor: '#64C280',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12rem',
    borderWidth: 0.5,
  },
  unreadMessageCountViewStyle: {
    width: '14%',
    height: 50,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
  },

  renderThreadNameStyles: {
    flexDirection: 'row',
    width: '59%',
    height: 50,
    left: '4.4%',
    paddingTop: 8,
  },
  recentTextMessageStyles: {
    color: '#9295A5',
    fontSize: 15,
    marginLeft: 1,
    opacity: 1,
    marginTop: 2,
    width: '86%',
  },
  mainContainerView: {
    flexDirection: 'column',
    width: '67%',
    height: 50,
  },
  customerAvtarStyles: {
    width: '17%',
    justifyContent: 'center',
  },
  titleTextStyle: {
    marginLeft: 1,
    fontSize: 16,
    opacity: 1,
    width: '86%',
  },
  renderTimerStylesWithUnreadCount: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
    opacity: 1,
    top: '-11%',
  },
  renderTimerStylesWithouUnreadCount: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#9295A5',
    opacity: 0.5,
    top: '-11%',
  },
  containerView: {
    width: '54%',
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ThreadsItem;
