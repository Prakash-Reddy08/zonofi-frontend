import React from 'react';
import { ConversationProps } from '../../common';
import { View } from 'react-native';
import { conversationStyles } from '../styles';
import { ChatHeader } from '../chat-header';
import { MessageList } from '../message-list';

export const Conversation: React.FC<ConversationProps> = ({
  onOpenDetails,
  onGoBack,
}) => {
  return (
    <View style={[conversationStyles.flex1]}>
      <ChatHeader onOpenDetails={onOpenDetails} onGoBack={onGoBack} />
      <View style={[conversationStyles.flex1]}>
        <MessageList />
      </View>
    </View>
  );
};
