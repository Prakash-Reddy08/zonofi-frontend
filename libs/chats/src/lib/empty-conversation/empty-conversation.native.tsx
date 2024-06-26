import React from 'react';
import { useGetCurrentChannelData } from '../hooks';
import { View, Text } from 'react-native';
import { chatStyles } from '../styles';
import { Avatar } from '../avatar';
import { emptyConversationStyles } from './empty-conversation.styles';
import { theme } from '@zonofi/common';
import { EMPTY_CHANNEL_MESSAGE } from './empty-conversation-common';

export const EmptyConversation: React.FC = () => {
  const { channelId, channelName } = useGetCurrentChannelData();
  return (
    <View
      style={[chatStyles.flexColumnAlCenter, emptyConversationStyles.container]}
    >
      <Avatar
        id={channelId}
        size={'large'}
        title={channelName}
        variant={'user'}
      />
      <Text style={[chatStyles.fontSemiBold20, { color: theme.text.primary }]}>
        {channelName}
      </Text>
      <Text
        style={[chatStyles.fontRegular16, emptyConversationStyles.emptyMessage]}
      >
        {EMPTY_CHANNEL_MESSAGE}
      </Text>
    </View>
  );
};
