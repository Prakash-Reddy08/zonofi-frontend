// @ts-nocheck
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
//todo
import _orderBy from 'lodash/orderBy';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
//todo
import { ChannelList } from '../channel-list/channel-list';
import { titleTruncate } from '@zonofi/shared';
import { getCustomerChannelItemById } from '@zonofi/seller-rtk-store';
import { ForwardChatChannelItem } from '@zonofi/seller-chats-stack';

const CustomerChannels = (props) => {
  const theme: any = useTheme();
  const { fonts, fontSize, colors } = theme;
  const {
    item,
    index,
    onChannelPress,
    handleLeaveChannel,
    selectedChannelId,
    forward,
    forwardSelectedChannels,
    selectedMessageId,
  } = props;

  const [channelId, setChannelId] = useState('');
  const [header, setHeader] = useState(new Map());
  const [onSelectId, setOnSelectId] = useState('');

  const innerViewBgColor = colors.bgInnerColorsList[index % 7];
  const channelName = item?.customerGroupName;
  const channelCounts = item.unreadMessageCount ?? 0;
  const group = getCustomerChannelItemById(onSelectId);
  const arr = Array.from(header.keys());
  const findIndexOfSelectedId = arr.indexOf(onSelectId);

  const renderItem = () => {
    const channels = group?.channels ? group?.channels : [];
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
    if (item?.customerGroupId === channelId) {
      return (
        <View>
          <View
            style={[
              styles.dividerLine,
              { backgroundColor: colors.borderColorsList[index % 7] },
            ]}
          />
          {orderedChannels.map((channel, index) => {
            return (
              <View key={index}>
                {forward ? (
                  <ChannelList
                    key={index}
                    channel={channel}
                    navigateToChatScreen={props.navigateToChatScreen}
                    // onChannelPress={onChannelPress}
                    // selectedChannelId={selectedChannelId}
                    // handleLeaveChannel={handleLeaveChannel}
                    // forward={forward}
                  />
                ) : (
                  selectedMessageId !== channel.id && (
                    <ForwardChatChannelItem
                      key={index}
                      channel={channel}
                      onChannelPress={onChannelPress}
                      // selectedChannelId={selectedChannelId}
                      // handleLeaveChannel={handleLeaveChannel}
                      // forward={forward}
                      selectedChannels={forwardSelectedChannels}
                    />
                  )
                )}
              </View>
            );
          })}
        </View>
      );
    }
  };

  const renderSubGroups = (group, index) => {
    return (
      <TouchableOpacity
        key={index}
        style={[styles.subItemStyle, { backgroundColor: innerViewBgColor }]}
        onPress={() => {
          setOnSelectId(group.customerGroupId);
          const headerData = new Map(header);
          const obj = {
            customerGroupName: group?.customerGroupName,
            customerGroupId: group?.customerGroupId,
          };
          headerData.set(`${group?.customerGroupId}`, obj);
          setHeader(headerData);
        }}
      >
        <View style={styles.unreadCountMainView}>
          <Text
            style={[
              fontSize.p1,
              fonts.regular,
              styles.customerChannelParentName,
            ]}
          >
            {group?.customerGroupName}
          </Text>
          {group?.unreadMessageCount > 0 && (
            <View style={styles.unreadmsgCountView}>
              <Text
                style={[
                  theme.fonts.bold,
                  theme.fontSize.p0,
                  styles.unreadmsgCountText,
                ]}
              >
                {group?.unreadMessageCount}
              </Text>
            </View>
          )}
        </View>
        <Icon type="entypo" name="chevron-right" size={24} color="#fff" />
      </TouchableOpacity>
    );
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
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
        onPress={() => {
          if (item?.customerGroupId === channelId) {
            setHeader(new Map());
            setChannelId('');
            setOnSelectId('');
            // setOnSelectSubGroupId('');
          } else {
            // setOnSelectSubGroupId(item?.customerGroupId);
            setOnSelectId(item.customerGroupId);
            const headerData = new Map(header);
            const obj = {
              customerGroupName: item?.customerGroupName,
              customerGroupId: item?.customerGroupId,
            };
            headerData.set(`${item?.customerGroupId}`, obj);
            setHeader(headerData);
            setChannelId(item.customerGroupId);
          }
        }}
      >
        {header.size > 1 ? (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <TouchableOpacity
              style={{ marginLeft: -10, marginEnd: 10 }}
              onPress={() => {
                if (findIndexOfSelectedId) {
                  setOnSelectId(arr[findIndexOfSelectedId - 1]);
                }
                const headerData = new Map(header);
                arr.slice(findIndexOfSelectedId).map((id) => {
                  headerData.delete(`${id}`);
                });
                setHeader(headerData);
              }}
            >
              <Icon type="feather" name="chevron-left" size={28} color="#fff" />
            </TouchableOpacity>
            {Array.from(header.values()).map((t, index) => {
              return (
                <View
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  key={index}
                >
                  <TouchableOpacity
                    onPress={() => {
                      setOnSelectId(t?.customerGroupId);
                      const selectedIndex = arr.indexOf(t?.customerGroupId);
                      const headerData = new Map(header);
                      arr.slice(selectedIndex + 1).map((id) => {
                        headerData.delete(`${id}`);
                      });
                      setHeader(headerData);
                    }}
                  >
                    <Text
                      style={[
                        fontSize.p1,
                        fonts.regular,
                        {
                          alignItems: 'center',
                          justifyContent: 'center',
                          color:
                            onSelectId === t?.customerGroupId
                              ? colors.white
                              : '#9295a5',
                          paddingRight: 5,
                        },
                      ]}
                    >
                      {t?.customerGroupName}
                    </Text>
                  </TouchableOpacity>
                  {header.size > 1 && header.size - 1 !== index && (
                    <Icon
                      type="feather"
                      name="arrow-right"
                      size={14}
                      color="#9295a5"
                      style={{ paddingRight: 5 }}
                    />
                  )}
                </View>
              );
            })}
          </View>
        ) : (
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
            {channelCounts > 0 && (
              <View style={styles.unreadmsgCountView}>
                <Text
                  style={[
                    theme.fonts.bold,
                    theme.fontSize.p0,
                    styles.unreadmsgCountText,
                  ]}
                >
                  {channelCounts}
                </Text>
              </View>
            )}
          </View>
        )}

        {item?.customerGroupId === channelId ? (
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
      {channelId !== '' && renderItem()}
      {group?.customerGroups?.map((group, index) => {
        return renderSubGroups(group, index);
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  itemStyle: {
    width: '100%',
    borderRadius: 6,
    paddingLeft: 13,
    marginBottom: 15,
    paddingVertical: 14,
    borderWidth: 1,
  },
  subItemStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    marginVertical: 10,
    alignItems: 'center',
    marginEnd: 13,
    paddingHorizontal: 13,
    borderRadius: 6,
  },
  dividerLine: {
    height: 2,
    marginVertical: 18,
    marginEnd: 10,
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  unreadmsgCountView: {
    width: 21,
    height: 21,
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    marginLeft: 9,
    alignSelf: 'center',
  },
  unreadmsgCountViewMobile: {
    width: 21,
    height: 21,
    backgroundColor: 'yellow',
    borderRadius: '11rem',
    borderRadius: 11,
    marginLeft: 80,
    alignItems: 'center',
    justifyContent: 'center',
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

export default CustomerChannels;
