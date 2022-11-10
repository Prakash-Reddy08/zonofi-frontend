import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getAllChannels } from '@zonofi/seller-rtk-store';
import {ChannelList} from '../channel-list/channel-list';

export const ChannelsContainer = () => {
    const theme = useTheme();
    //@ts-ignore
    const { colors, fonts, fontSize } = theme;
    const data = useAppSelector(getAllChannels);
  console.log(data, 'datadatadata')

  const renderWorkspaceChannels = () => {
    if (data?.length > 0) {
      return (
        <TouchableOpacity
          style={{ marginHorizontal: 15 }}
        //   onPress={() => {
        //     AnalyticsService.logEvent({
        //       category: 'Channel List',
        //       action: 'channels_list_mychannelstab_clicked',
        //     });
        //     if (showChannels === 'My Channels') {
        //       setShowChannels('');
        //     } else {
        //       setShowChannels('My Channels');
        //     }
        //   }}
        >

        
            <View style={{ marginTop: -10, marginBottom: 10 }}>
              {data.map((channel, index) => {
                return (
                  <View>
                    {(
                      <ChannelList
                        key={index}
                        channel={channel}
                        // onChannelPress={onChannelPress}
                        // selectedChannelId={selectedChannelId}
                        // handleLeaveChannel={handleLeaveChannel}
                        // forward={forward}
                      />
                    )}
                  </View>
                );
              })}
            </View>
          
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
  };


  return (
    <View style={{ flex: 1 }}>

   
      <ScrollView style={{ flex: 1 }} showsHorizontalScrollIndicator={false}>
        
        {renderWorkspaceChannels()}
        
      </ScrollView>
     
    </View>
   
  );
};

const styles = EStyleSheet.create({
  dividerLine: {
    height: '2rem',
    // marginTop: '5rem',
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

