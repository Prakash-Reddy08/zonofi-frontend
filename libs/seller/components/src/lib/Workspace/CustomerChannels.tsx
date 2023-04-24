// @ts-nocheck
import React, { useState } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
//todo
import _orderBy from 'lodash/orderBy';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb, titleTruncate, AnalyticsService } from '@zonofi/seller-helpers';
import ChannelItem from './ChannelItem';

// removed seller store

// import { groupOperations } from '@zonofi/seller-store';
import { ForwardChannelItem } from '../Forward';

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
  } = props;
  const [channelId, setChannelId] = useState('');
  const [header, setHeader] = useState(new Map());
  const [onSelectId, setOnSelectId] = useState('');

  // let innerViewBgColor = colors.bgInnerColorsList[index % 7];
  // let channelName = item?.customerGroupName;
  // let channelCounts = item.unreadMessageCount;
  // // let group = groupOperations.getCustomerChannelItemById(onSelectId);
  // let arr = Array.from(header.keys());
  // let findIndexOfSelectedId = arr.indexOf(onSelectId);

  // const renderItem = () => {
  //   let channels = group?.channels ? group?.channels : [];
  //   let orderedChannels = _orderBy(
  //     channels,
  //     [
  //       (channel) => {
  //         return channel?.unreadMessageCount || 0;
  //       },
  //       (channel) => {
  //         return channel?.latestMessageTime || 0;
  //       },
  //       (channel) => {
  //         return channel?.updatedDate ? moment(channel.updatedDate) : '';
  //       },
  //     ],
  //     ['desc', 'desc', 'desc']
  //   );
  //   // let orderedChannels = channels;
  //   if (item?.customerGroupId === channelId) {
  //     return (
  //       <View>
  //         <View
  //           style={[
  //             styles.dividerLine,
  //             { backgroundColor: colors.borderColorsList[index % 7] },
  //           ]}
  //         />
  //         {orderedChannels.map((channel, index) => {
  //           return (
  //             <View key={index}>
  //               {forward === undefined ? (
  //                 <ChannelItem
  //                   key={index}
  //                   channel={channel}
  //                   onChannelPress={onChannelPress}
  //                   selectedChannelId={selectedChannelId}
  //                   handleLeaveChannel={handleLeaveChannel}
  //                   forward={forward}
  //                 />
  //               ) : (
  //                 <ForwardChannelItem
  //                   key={index}
  //                   channel={channel}
  //                   onChannelPress={onChannelPress}
  //                   selectedChannelId={selectedChannelId}
  //                   handleLeaveChannel={handleLeaveChannel}
  //                   forward={forward}
  //                   selectedChannels={forwardSelectedChannels}
  //                 />
  //               )}
  //             </View>
  //           );
  //         })}
  //       </View>
  //     );
  //   }
  // };

  // const renderSubGroups = (group, index) => {
  //   return (
  //     <TouchableOpacity
  //       key={index}
  //       style={[styles.subItemStyle, { backgroundColor: innerViewBgColor }]}
  //       onPress={() => {
  //         setOnSelectId(group.customerGroupId);
  //         let headerData = new Map(header);
  //         let obj = {
  //           customerGroupName: group?.customerGroupName,
  //           customerGroupId: group?.customerGroupId,
  //         };
  //         headerData.set(`${group?.customerGroupId}`, obj);
  //         setHeader(headerData);
  //       }}
  //     >
  //       <View style={styles.unreadCountMainView}>
  //         <Text
  //           style={[
  //             fontSize.p1,
  //             fonts.regular,
  //             styles.customerChannelParentName,
  //           ]}
  //         >
  //           {group?.customerGroupName}
  //         </Text>
  //         {group?.unreadMessageCount > 0 && (
  //           <View style={styles.unreadmsgCountView}>
  //             <Text
  //               style={[
  //                 theme.fonts.bold,
  //                 theme.fontSize.p0,
  //                 styles.unreadmsgCountText,
  //               ]}
  //             >
  //               {group?.unreadMessageCount}
  //             </Text>
  //           </View>
  //         )}
  //       </View>
  //       <Icon type="entypo" name="chevron-right" size={24} color="#fff" />
  //     </TouchableOpacity>
  //   );
  // };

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
      {/* <TouchableOpacity
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
        onPress={() => {
          AnalyticsService.logEvent({
            category: 'Channel List',
            action: 'channels_list_custchannel_grouptab_clicked',
          });
          if (item?.customerGroupId === channelId) {
            setHeader(new Map());
            setChannelId('');
            setOnSelectId('');
            // setOnSelectSubGroupId('');
          } else {
            // setOnSelectSubGroupId(item?.customerGroupId);
            setOnSelectId(item.customerGroupId);
            let headerData = new Map(header);
            let obj = {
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
                let headerData = new Map(header);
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
                      let selectedIndex = arr.indexOf(t?.customerGroupId);
                      let headerData = new Map(header);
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
              {isWeb()
                ? titleTruncate(channelName, 22)
                : titleTruncate(channelName, 43)}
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
      </TouchableOpacity> */}
      {/* {channelId !== '' && renderItem()}
      {group?.customerGroups.map((group, index) => {
        return renderSubGroups(group, index);
      })} */}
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
  subItemStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: '14rem',
    marginVertical: '10rem',
    alignItems: 'center',
    marginEnd: '13rem',
    paddingHorizontal: '13rem',
    borderRadius: '6rem',
  },
  dividerLine: {
    height: '2rem',
    marginVertical: '18rem',
    marginEnd: '10rem',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  unreadmsgCountView: {
    width: '21rem',
    height: '21rem',
    backgroundColor: '#e85b49',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '11rem',
    marginLeft: '9rem',
    alignSelf: 'center',
  },
  unreadmsgCountViewMobile: {
    width: '21rem',
    height: '21rem',
    backgroundColor: 'yellow',
    borderRadius: '11rem',
    alignSelf: 'center',
    marginLeft: '90%',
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
