import React, { useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getAllChannels,
  getSelectedPrincipal,
  getWorkspace,
  useLazyGetCustomerGroupChannelsQuery,
  getCustomerChannelItems
} from '@zonofi/seller-rtk-store';
import { ChannelList } from '../channel-list/channel-list';
import _ from 'lodash';
import moment from 'moment';
import { ChannelTitle } from '../channel-title/channel-title';
import { ChannelHeader } from '../channel-header/channel-header';

enum ChannelType {
  MyChannels = 'T',
  PrincipalChannels = 'P',
  CustomerChannels = 'C',
  NONE = '',
}

export const ChannelsContainer = () => {
  const theme = useTheme();
  const [selectedChannel, setSelectedChannel] = useState(
    ChannelType.MyChannels
  );
  const channels = useAppSelector(getAllChannels);
  const workspaceData = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const customerGroupChannels = useAppSelector(getCustomerChannelItems)
  const [fetchCustomerGroups] = useLazyGetCustomerGroupChannelsQuery();

React.useEffect(() => {
 console.log(customerGroupChannels, 'fetchCustomerGroupsfetchCustomerGroups')
}, [customerGroupChannels])


  React.useEffect(() => {
    fetchCustomerGroups({
      workspaceId: workspaceData?.id
    })
  }, [workspaceData])
  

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
          (x) => x.channelType === ChannelType.MyChannels
        );
      case ChannelType.PrincipalChannels: {
        const principalChannels = orderedChannels?.filter(
          (x) => x.linkedWorkspaceId === selectedPrincipal?.id
        );
        return principalChannels?.filter(
          (x) => x.channelType === ChannelType.PrincipalChannels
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
            unreadCountTotal={10}
            isOpen={selectedChannel === channelType}
          />

          {selectedChannel === channelType && (
            <View style={{ marginTop: -10, marginBottom: 10 }}>
              {getChannels(channelType).map((channel, index) => {
                return (
                  <View>
                    {
                      <ChannelList
                        key={index}
                        channel={channel}
                        // onChannelPress={onChannelPress}
                        // selectedChannelId={selectedChannelId}
                        // handleLeaveChannel={handleLeaveChannel}
                        // forward={forward}
                      />
                    }
                  </View>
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
    <View style={{ flex: 1 }}>
      <ChannelHeader user={workspaceData?.spaceName} />
      <ScrollView style={{ flex: 1 }} showsHorizontalScrollIndicator={false}>
        {renderChannels(ChannelType.MyChannels)}
        {renderChannels(ChannelType.PrincipalChannels)}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  dividerLine: {
    height: 2,
    // marginTop: '5',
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
