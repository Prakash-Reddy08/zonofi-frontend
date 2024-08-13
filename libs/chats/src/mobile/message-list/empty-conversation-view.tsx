import React from 'react';
import { View } from 'react-native';
import { Text } from '../text';
import { conversationStyles } from '../styles';
import { Avatar } from '../avatar';
import {
  EMPTY_CHANNEL_MESSAGE,
  EMPTY_THREAD_MESSAGE,
  chatStyles,
  useGetCurrentChannelData,
} from '../../common';
import { msgListStyles } from './styles';

export const EmptyConversationView: React.FC = () => {
  const { channelId, channelName, isChannel, emojiId } =
    useGetCurrentChannelData();

  return (
    <View
      style={[
        conversationStyles.flexColumnAlCenter,
        msgListStyles.emptyContainer,
      ]}
    >
      <Avatar
        id={channelId}
        size={'large'}
        title={channelName}
        variant={'user'}
        emojiId={emojiId}
      />
      <Text style={[chatStyles.fontSemiBold20Primary]}>{channelName}</Text>
      <Text
        style={[chatStyles.fontRegular16Secondary, msgListStyles.emptyMessage]}
      >
        {isChannel ? EMPTY_CHANNEL_MESSAGE : EMPTY_THREAD_MESSAGE}
      </Text>
    </View>
  );
};
