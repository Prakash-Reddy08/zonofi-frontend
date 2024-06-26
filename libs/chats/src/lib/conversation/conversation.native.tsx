import React from 'react';
import { ConversationProps } from './conversation-common';
import { ChatHeader } from '../chat-header';
import { View } from 'react-native';
import { useGetCurrentChannelData } from '../hooks';
import { MessageInput } from '../message-input';

export const Conversation: React.FC<ConversationProps> = ({
  onOpenDetails,
}) => {
  const { channelId, channelName, hideInput } = useGetCurrentChannelData();

  return (
    <View>
      <ChatHeader onOpenDetails={onOpenDetails} />
      <MessageInput hidden={hideInput} />
    </View>
  );
};
