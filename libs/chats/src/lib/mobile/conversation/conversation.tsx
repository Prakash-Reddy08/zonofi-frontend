import React from 'react';
import { ChatHeader } from '../chat-header';
import { ConversationProps, useGetCurrentChannelData } from '../../common';
import { View } from 'react-native';
import { MessageInput } from '../message-input';
import { MessageList } from '../message-list';
import { conversationStyles } from '../styles';

export const Conversation: React.FC<ConversationProps> = ({
  onOpenDetails,
  onGoBack,
}) => {
  const { hideInput } = useGetCurrentChannelData();

  return (
    <View style={[conversationStyles.flex1]}>
      <ChatHeader onOpenDetails={onOpenDetails} onGoBack={onGoBack} />
      <View style={[conversationStyles.flex1]}>
        <MessageList />
      </View>
      <MessageInput hidden={hideInput} />
    </View>
  );
};
