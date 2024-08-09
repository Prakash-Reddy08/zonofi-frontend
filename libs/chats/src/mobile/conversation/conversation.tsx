import React from 'react';
import { ConversationProps, useGetCurrentChannelData } from '../../common';
import { View } from 'react-native';
import { conversationStyles } from '../styles';
import { ChatHeader } from '../chat-header';
import { MessageList } from '../message-list';
import { MessageInput } from '../message-input';

export const Conversation: React.FC<ConversationProps> = ({
  onOpenDetails,
  onGoBack,
  navigateToIssueThread,
}) => {
  const { hideInput, isApp } = useGetCurrentChannelData();

  return (
    <View style={[conversationStyles.flex1]}>
      <ChatHeader onOpenDetails={onOpenDetails} onGoBack={onGoBack} />
      <View style={[conversationStyles.flex1]}>
        <MessageList
          isAppChannel={isApp}
          navigateToIssueThread={navigateToIssueThread}
        />
        <MessageInput hidden={hideInput} />
      </View>
    </View>
  );
};
