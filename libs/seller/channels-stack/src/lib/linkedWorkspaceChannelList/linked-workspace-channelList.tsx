import React, { useState } from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import _orderBy from 'lodash/orderBy';
import moment from 'moment';
import {
  getChannelsById,
  unreadMessegeCountMyChannels,
} from '@zonofi/seller-rtk-store';
import { Avatar, imageTitle, titleTruncate } from '@zonofi/shared';
import ChannelList from '../channel-list/channel-list';
import Icon from 'react-native-easy-icon';

const LinkedWorkspaceChannelList = (props) => {
  const theme: any = useTheme();
  const { fonts, fontSize, colors } = theme;
  const { item, index, forward } = props;
  const [channelId, setChannelId] = useState(props?.defaultId);
  const channelName = item?.spaceName;
  const title = item ? imageTitle(channelName, 1) : '';
  const unreadCountTotal = unreadMessegeCountMyChannels(item?.channels);

  const renderItem = (item: any) => {
    // console.log(item, 'ITEM');
    const principalids = item.channels.map((el) => el.id);
    const channels = item?.channels ? getChannelsById(principalids) : [];

    const orderedChannels = _orderBy(
      channels,
      [
        (channel) => {
          return channel?.unreadMessageCount || 0;
        },
        (channel) => {
          return channel?.latestMessageTime || 0;
        },
        (channel) => {
          return channel?.updatedDate ? moment(channel.updatedDate) : '';
        },
      ],
      ['desc', 'desc', 'desc']
    );
    if (item?.id === channelId) {
      return (
        <View style={{ marginBottom: -4 }}>
          <View
            style={[
              styles.dividerLine,
              { backgroundColor: colors.borderColorsList[index % 7] },
            ]}
          />
          {orderedChannels?.map((channel, index) => {
            return (
              <View key={index}>
                {!forward ? (
                  <ChannelList
                    key={index}
                    channel={channel}
                    forward={forward}
                    navigateToChatScreen={props.navigateToChatScreen}
                  />
                ) : (
                  <View></View>
                  //   <ForwardChannelItem
                  //     key={index}
                  //     channel={channel}
                  //     onChannelPress={onChannelPress}
                  //     selectedChannelId={selectedChannelId}
                  //     handleLeaveChannel={handleLeaveChannel}
                  //     forward={forward}
                  //     selectedChannels={forwardSelectedChannels}
                  //   />
                )}
              </View>
            );
          })}
        </View>
      );
    }
  };

  const handleSetSelectedChannel = (id: string) => {
    if (id === channelId) {
      setChannelId('');
    } else {
      setChannelId(id);
    }
  };

  return (
    <View
      style={[
        styles.itemStyle,
        {
          backgroundColor: colors.bgColorsList[index % 7],
          borderColor: colors.borderColorsList[index % 7],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.touchableOpacityStyles}
        onPress={() => handleSetSelectedChannel(item.id)}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <View style={{ paddingRight: 5 }}>
            <Avatar title={title} size={20} />
          </View>
          <View style={styles.unreadCountMainView}>
            <Text
              style={[
                fontSize.p1,
                fonts.semiBold,
                styles.customerChannelParentName,
              ]}
            >
              {titleTruncate(channelName, 43)}
            </Text>
          </View>
          {unreadCountTotal > 0 && (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                  theme.fonts.bold,
                  theme.fontSize.p0,
                  styles.unreadmsgCountText,
                ]}
              >
                {unreadCountTotal ? unreadCountTotal : 0}
              </Text>
            </View>
          )}
        </View>
        {item?.id === channelId ? (
          <Icon
            type="feather"
            name="minus"
            size={28}
            color="#9295a5"
            style={{ marginRight: 8 }}
          />
        ) : (
          <Icon
            type="ionicon"
            name="add-outline"
            size={30}
            color="#fff"
            style={{ marginRight: 5 }}
          />
        )}
      </TouchableOpacity>
      {renderItem(item)}
    </View>
  );
};

const styles = StyleSheet.create({
  itemStyle: {
    width: '100%',
    borderRadius: 6,
    borderWidth: 1,
    paddingLeft: 13,
    marginBottom: 15,
    paddingVertical: 14,
  },
  imageStyle: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    marginRight: 10,
  },
  dividerLine: {
    height: 2,
    marginTop: 18,
    marginEnd: 10,
    marginBottom: 15,
  },
  unreadmsgCountView: {
    width: 20,
    height: 20,
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    marginLeft: 9,
    alignSelf: 'center',
  },
  unreadmsgCountText: {
    color: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginLeft: -2,
    marginTop: -1,
  },
  unreadCountMainView: {
    flexDirection: 'row',
  },
  customerChannelParentName: {
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
  },
  touchableOpacityStyles: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default LinkedWorkspaceChannelList;
