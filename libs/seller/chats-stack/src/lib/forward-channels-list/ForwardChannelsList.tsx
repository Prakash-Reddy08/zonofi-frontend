import React, { useState } from 'react';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import {
  Channel,
  getAllChannels,
  getCustomerChannelGroups,
  getUserData,
  getWorkspace,
  store,
  unreadMessegeCountMyChannels,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import { View, TouchableOpacity, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { ForwardChatChannelItem } from '../../lib';
import {
  CustomerChannels,
  ChannelTitle,
} from '@zonofi/seller-channels-stack';

/* eslint-disable-next-line */
export interface ForwardChannelsListProps {
  onChannelPress: (channel: Channel) => void;
  forwardSelectedChannels: any;
  selectedMessageId:string;
}

enum ChannelType {
  MyChannels = 'T',
  PrincipalChannels = 'P',
  CustomerChannels = 'C',
  NONE = '',
}

export const ForwardChannelsList: React.FC<ForwardChannelsListProps> = ({
  onChannelPress,
  forwardSelectedChannels,
  selectedMessageId,
}) => {
  const theme = useTheme();
  const [selectedChannel, setSelectedChannel] = useState(
    ChannelType.MyChannels
  );

  const user = getUserData(store?.getState());
  const workspaceData = getWorkspace(store?.getState());
  const channels = useAppSelector(getAllChannels);
  const customerGroupChannels = useAppSelector(getCustomerChannelGroups);

  const getChannels = (channelType: ChannelType) => {
    const orderedChannels = _.orderBy(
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

    switch (channelType) {
      case ChannelType.MyChannels:
        return orderedChannels?.filter(
          (x) => x?.channelType === ChannelType.MyChannels
        );
      case ChannelType.PrincipalChannels: {
        return orderedChannels?.filter(
          (x) => x?.channelType === ChannelType.PrincipalChannels
        );
      }
      default:
        return orderedChannels?.filter(
          (x) => x.channelType === ChannelType.CustomerChannels
        );
        break;
    }
  };

  const channelHeader = (channelType: ChannelType) => {
    switch (channelType) {
      case ChannelType.MyChannels:
        return 'My Channels';
      case ChannelType.PrincipalChannels:
        return 'Principal Channels';
      default:
        return 'Customer Channels';
    }
  };

  const renderChannels = (channelType: ChannelType) => {
    if (channels?.length > 0) {
      return (
        <TouchableOpacity
          style={{ marginHorizontal: 15 }}
          onPress={() => {
            selectedChannel === channelType
              ? setSelectedChannel(ChannelType.NONE)
              : setSelectedChannel(channelType);
          }}
        >
          <ChannelTitle
            forward={undefined}
            title={channelHeader(channelType)}
            unreadCountTotal={unreadMessegeCountMyChannels(
              workspaceData?.channels
            )}
            isOpen={selectedChannel === channelType}
          />

          {selectedChannel === channelType &&
            selectedChannel === ChannelType.MyChannels && (
              <View style={{ marginTop: -10, marginBottom: 10 }}>
                {getChannels(channelType).map((channel, index) => {
                  return (
                    channel.id !== selectedMessageId && (
                      <View>
                        <ForwardChatChannelItem
                          key={index}
                          selectedChannels={forwardSelectedChannels}
                          channel={channel}
                          onChannelPress={onChannelPress}
                          // selectedChannelId={selectedChannelId}
                        />
                      </View>
                    )
                  );
                })}
              </View>
            )}

          {selectedChannel === channelType &&
            channelType === ChannelType.PrincipalChannels && (
              <View style={{ marginTop: -10, marginBottom: 10 }}>
                <View style={styles.mainViewPrincipal}>
                  {selectedChannel === ChannelType.PrincipalChannels && (
                    <>
                      {getChannels(channelType).map((channel, index) => {
                        console.log(channel, 'nmilogerrrrr');
                        return (
                          <View>
                            {channel.id !== selectedMessageId && (
                              <ForwardChatChannelItem
                                key={index}
                                selectedChannels={forwardSelectedChannels}
                                channel={channel}
                                onChannelPress={onChannelPress}
                                // selectedChannelId={selectedChannelId}
                              />
                            )}
                          </View>
                        );
                      })}
                    </>
                  )}
                </View>
              </View>
            )}

          {selectedChannel === channelType &&
            channelType === ChannelType.CustomerChannels && (
              <View>
                {customerGroupChannels.length > 0 &&
                  customerGroupChannels?.map((group, index) => {
                    return (
                      <CustomerChannels
                        key={index}
                        index={index}
                        item={group}
                        onChannelPress={onChannelPress}
                        // onselectSubGroupId={onselectSubGroupId}
                        // setOnSelectSubGroupId={setOnSelectSubGroupId}
                        // handleLeaveChannel={""}
                        // selectedChannelId={selectedChannelId}
                        forward={false}
                        forwardSelectedChannels={forwardSelectedChannels}
                        selectedMessageId={selectedMessageId}
                      />
                    );
                  })}
              </View>
            )}

          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
    return;
  };

  return (
    <BottomSheetScrollView showsHorizontalScrollIndicator={false}>
      <View>
        <View style={styles.containerhead}>
          <Text
            style={[theme.fonts.light, theme.fonts.medium, { color: 'white' }]}
          >
            Forward to... 45
          </Text>
        </View>
        {renderChannels(ChannelType.MyChannels)}
        {renderChannels(ChannelType.PrincipalChannels)}
        {customerGroupChannels.length > 0 &&
          renderChannels(ChannelType.CustomerChannels)}
      </View>
    </BottomSheetScrollView>
  );
};

const styles = EStyleSheet.create({
  containerhead: {
    alignSelf: 'center',
    marginTop: 6,
    paddingTop: 5,
    paddingBottom: 5,
  },
  dividerLine: {
    height: '2rem',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#34353e',
  },
  viewSwitcher: {
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
    height: '8%',
    backgroundColor: '#2D2F39',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  viewSwitcherIcon: {
    borderRadius: 6,
    width: '50%',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    color: '#FFFFFF',
  },
});
