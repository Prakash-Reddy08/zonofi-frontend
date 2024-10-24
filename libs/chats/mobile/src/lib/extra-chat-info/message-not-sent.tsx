import { ChatSVGS, RATE_LIMIT_EXCEEDED_MESSAGE } from '@zonofi/chats-common';
import React from 'react';
import { View, Text } from 'react-native';
import { extraInfoStyles } from './styles';

export const MessageNotSent: React.FC = () => {
  return (
    <View
      style={[extraInfoStyles.extraChatInfo, extraInfoStyles.messageNotSent]}
    >
      <ChatSVGS.MsgFailed />
      <Text style={extraInfoStyles.messageNotSentText}>
        {RATE_LIMIT_EXCEEDED_MESSAGE}
      </Text>
    </View>
  );
};
