import React from 'react';
import { View, Dimensions, Text } from 'react-native';
import { ChatBoxScreen } from '../chatbox-screen/ChatboxScreen';
import { ChannelsContainer } from '@zonofi/seller-channels-stack';

export const ChannelsScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View
          style={{
            backgroundColor: '#21222b',
            minWidth: 260,
          }}
        >
          <ChannelsContainer />
        </View>

        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View
              style={{
                flex: 1,
              }}
            >
              <ChatBoxScreen />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
