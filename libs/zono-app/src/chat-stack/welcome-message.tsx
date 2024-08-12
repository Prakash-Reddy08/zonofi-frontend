import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar, Text } from '../common';
import { ACTUAL_HEIGHT, Strings } from '../constants';
import { getCurrentChannel, store } from '@zonofi/seller-rtk-store';

export const WelcomeMessage: React.FC = () => {
  const channel = getCurrentChannel(store.getState());
  const { channelName = '' } = channel || {};

  return (
    <View
      style={[
        globalStyles.flexColumnAlCenter,
        globalStyles.mH16,
        globalStyles.mB16,
        globalStyles.flex1,
        globalStyles.justifyContentFlexEnd,
        { height: ACTUAL_HEIGHT * 0.7 },
      ]}
    >
      <Avatar size={60} title={channelName} />
      <Text
        style={[
          globalStyles.ttHovesDemiBold20,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {channelName}
      </Text>
      <Text
        style={[
          globalStyles.mV8,
          globalStyles.ttHovesRegular16,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].darkGrey },
        ]}
      >
        {Strings.EMPTY_CHANNEL_MESSAGE}
      </Text>
    </View>
  );
};
