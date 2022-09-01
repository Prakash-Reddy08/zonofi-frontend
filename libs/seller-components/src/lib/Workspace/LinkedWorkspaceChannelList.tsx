import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, Platform } from 'react-native';
import { useTheme } from 'react-native-paper';
import _orderBy from 'lodash/orderBy';
import moment from 'moment';
import { Ionicons, Feather } from '@expo/vector-icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import { imageTitle } from '../../Common/Utils/image';
import { isWeb } from '../../Common/Utils/config';
import { titleTruncate } from '../../Common/Utils/titleTruncate';
import CustomAvatar from '../../Common/Components/CustomAvatar';
import { channelsOperations } from '../../State/Ducks/Channels';
import ChannelItem from './ChannelItem';
import { AnalyticsService } from '../../Analytics';
import ForwardChannelItem from '../Forward/ForwardChannelItem';
import { unreadMessegeCountMyChannels } from '../../State/Ducks/Channels/Selectors';

const LinkedWorkspaceChannelList = (props) => {
  const theme: any = useTheme();
  const { fonts, fontSize, colors } = theme;
  const {
    item,
    index,
    onChannelPress,
    handleLeaveChannel,
    forward,
    selectedChannelId,
    forwardSelectedChannels,
  } = props;
  const [channelId, setChannelId] = useState(props?.defaultId);
  let channelName = item?.spaceName;
  let title = item ? imageTitle(channelName, 1) : '';
  let unreadCountTotal: number;

  if (item.channels.length > 0) {
    unreadCountTotal = unreadMessegeCountMyChannels(item.channels);
  }

  const renderItem = (item) => {
    let channels = item?.channels
      ? channelsOperations.getChannelsById(item?.channels)
      : [];
    let orderedChannels = _orderBy(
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
      ['desc', 'desc', 'desc'],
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
          {orderedChannels.map((channel, index) => {
            return (
              <View key={index}>
                {!forward ? (
                  <ChannelItem
                    key={index}
                    channel={channel}
                    onChannelPress={onChannelPress}
                    selectedChannelId={selectedChannelId}
                    handleLeaveChannel={handleLeaveChannel}
                    forward={forward}
                  />
                ) : (
                  <ForwardChannelItem
                    key={index}
                    channel={channel}
                    onChannelPress={onChannelPress}
                    selectedChannelId={selectedChannelId}
                    handleLeaveChannel={handleLeaveChannel}
                    forward={forward}
                    selectedChannels={forwardSelectedChannels}
                  />
                )}
              </View>
            );
          })}
        </View>
      );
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
      ]}>
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
        onPress={() => {
          AnalyticsService.logEvent({
            category: 'Channel List',
            action: 'channels_list_principalchannel_party_clicked',
          });
          if (item?.id === channelId) {
            setChannelId('');
          } else {
            setChannelId(item.id);
          }
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <CustomAvatar
            style={styles.imageStyle}
            userName={channelName}
            title={title}
            source={''}
            titleStyle={[fonts.semiBold, fontSize.p1]}
          />

          <View style={styles.unreadCountMainView}>
            <Text
              style={[
                fontSize.p1,
                fonts.semiBold,
                styles.customerChannelParentName,
              ]}>
              {isWeb()
                ? titleTruncate(channelName, 22)
                : titleTruncate(channelName, 43)}
            </Text>
          </View>
          {unreadCountTotal > 0 && (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                  theme.fonts.bold,
                  theme.fontSize.p0,
                  styles.unreadmsgCountText,
                ]}>
                {unreadCountTotal}
              </Text>
            </View>
          )}
        </View>
        {item?.id === channelId ? (
          <Feather
            name="minus"
            size={28}
            color="#9295a5"
            style={{ marginRight: 8 }}
          />
        ) : (
          <Ionicons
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

const styles = EStyleSheet.create({
  itemStyle: {
    width: '100%',
    borderRadius: '6rem',
    borderWidth: '1rem',
    paddingLeft: '13rem',
    marginBottom: '15rem',
    paddingVertical: '14rem',
  },
  imageStyle: {
    width: '22rem',
    height: '22rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '11rem',
    marginRight: Platform.select({
      web: '3rem',
      android: '10rem',
    }),
  },
  dividerLine: {
    height: '2rem',
    marginTop: '18rem',
    marginEnd: '10rem',
    marginBottom: '15rem',
  },
  unreadmsgCountView: {
    width: '20rem',
    height: '20rem',
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '11rem',
    marginLeft: '9rem',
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
});

export default LinkedWorkspaceChannelList;
