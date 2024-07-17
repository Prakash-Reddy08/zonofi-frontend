import React from 'react';
import { ConversationProps } from '../../common';
import { View } from 'react-native';
import { conversationStyles } from '../styles';

export const Conversation: React.FC<ConversationProps> = ({
  onOpenDetails,
  onGoBack,
}) => {
  return <View style={[conversationStyles.flex1]}></View>;
};
