import React, { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, Platform } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
// import CustomAvatar from '../CustomAvatar';
// import {
//   titleTruncate,
//   isWeb,
//   imageTitle,
// } from '@zonofi/seller-helpers';
// import MobileActionModal from '../MobileActionModal';
// import { unreadMessegeCountChannel } from '@zonofi/seller-store';

const channelActions = [
  { title: 'Pin Channel', type: 'Pin' },
  { title: 'Leave Channel', type: 'leave' },
  { title: 'Cancel', type: 'cancel' },
];

export const ChannelList = (props) => {
  const theme = useTheme();
  const { channel, onChannelPress, handleLeaveChannel } = props;
  const [isOpenModal, setIsOpenModal] = useState(false);
  // useEffect(() => {
  //   unreadMessegeCountChannel();
  // }, [channel?.unreadMessageCount]);
  // let channelName = channel?.channelName;
  // let title = imageTitle(channelName, 1);
  // //@ts-ignore
  // let titleFontstyle = theme.fontSize.h4;
  // //@ts-ignore
  // let fontSize = isWeb() ? theme.fontSize.p0 : theme.fontSize.p1;
  // let unreadMessageCountFontStyle = channel?.unreadMessageCount
  //   ? //@ts-ignore
  //     theme.fonts.bold
  //   : theme.fonts.regular;
  // let unreadMessageCountFontColor = channel?.unreadMessageCount
  //   ? //@ts-ignore
  //     theme.colors.white
  //   : '#9295a5';
  // let isSelectedChannelId = selectedChannelId
  //   ? selectedChannelId === channel?.id
  //     ? true
  //     : false
  //   : false;
  const leaveChannel = () => {
    handleLeaveChannel(channel);
    setIsOpenModal(false);
  };
  console.log(channel, 'channelchannelchannel')
  return (
    <View>
      <TouchableOpacity
        style={styles.itemStyle}
        // isSelectedChannelId={isSelectedChannelId}
        // onPress={() => {
        //   AnalyticsService.logEvent({
        //     category: 'Channels',
        //     action: `${channelName}_chat_channel_open`,
        //   });
        //   if (channel?.id) {
        //     onChannelPress(channel);
        //     unreadMessegeCountChannel();
        //     // linkTo(`/admin/reports`);
        //     // navigation.navigate()
        //   }
        // }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'center',
          }}
        >
          {/* <CustomAvatar
            style={styles.imageStyle}
            userName={channelName}
            // title={title}
            source={''}
            //@ts-ignore
            titleStyle={[titleFontstyle, theme.fonts.semiBold]}
          /> */}
          <Text
            style={[
              // unreadMessageCountFontStyle,
              // fontSize,
              {
                color: '#FFFFFF',
                alignItems: 'center',
                textTransform: 'capitalize',
              },
            ]}
          >
            {/* {isWeb()
              ? titleTruncate(channelName, 32)
              : titleTruncate(channelName, 43)} */}
              {channel.channelName}
          </Text>
          {channel?.unreadMessageCount &&
          channel?.unreadMessageCount !== '0' ? (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                  //@ts-ignore
                  theme.fonts.bold,
                  //@ts-ignore
                  theme.fontSize.p0,
                  {
                    //@ts-ignore
                    color: theme.colors.white,
                    alignItems: 'center',
                    justifyContent: 'center',
                    alignSelf: 'center',
                    marginLeft: -2,
                    marginTop: -1,
                  },
                ]}
              >
                {channel.unreadMessageCount}
              </Text>
            </View>
          ) : null}
        </View>
        {/* <TouchableOpacity
          style={{marginRight: 10}}
          onPress={() => setIsOpenModal(true)}>
          <Icon type='material-community'
            name="dots-horizontal"
            size={30}
            color="#9295a5"
          />
        </TouchableOpacity> */}
      </TouchableOpacity>
      {/* {isOpenModal && (
        <MobileActionModal
          isModalVisible={isOpenModal}
          onModalClose={() => {
            setIsOpenModal(false);
          }}
          leaveChannel={leaveChannel}
          onPinChannel={() => console.log('hi')}
          isTitle={true}
          title={channelName ?? 'unknown'}
          subTitle={channel?.membersCount}
          channelType={channel?.accessType}
          actionButton={channelActions}
        />
      )} */}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    // paddingHorizontal: '22rem',
    paddingTop: '5rem',
    paddingBottom: '5rem',
    marginTop: '3rem',
    alignItems: 'center',
  },
  itemStyle: {
    paddingVertical: '9rem',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: '22rem',
    height: '22rem',
    // backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: '11rem',
    marginRight: Platform.select({
      web: '5rem',
      android: '10rem',
    }),
  },
  unreadmsgCountView: {
    width: '22rem',
    height: '22rem',
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '11rem',
    marginLeft: '12rem',
    alignSelf: 'center',
    // position: 'absolute',
    // right: '20rem',
    // top: '8rem',
  },
});

