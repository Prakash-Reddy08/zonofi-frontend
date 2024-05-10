import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar } from '../common';
import { Strings } from '../constants';
import { getCurrentChannel, store } from '@zonofi/seller-rtk-store';

export const WelcomeMessage: React.FC = () => {
  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel;

  return (
    <View
      style={[
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.mH16,
        globalStyles.mB16,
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
          { color: colors['lightTheme'].darkGrey },
        ]}
      >
        {Strings.EMPTY_CHANNEL_MESSAGE}
      </Text>
    </View>
  );
};
