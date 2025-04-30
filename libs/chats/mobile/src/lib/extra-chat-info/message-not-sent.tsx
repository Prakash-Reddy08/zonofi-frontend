import { ChatSVGS } from '@zonofi/chats-common';
import React from 'react';
import { View, Text } from 'react-native';
import { extraInfoStyles } from './styles';
import { Strings } from '@zonofi/common';

export const MessageNotSent: React.FC = () => {
  return (
    <View
      style={[extraInfoStyles.extraChatInfo, extraInfoStyles.messageNotSent]}
    >
      <ChatSVGS.MsgFailed />
      <Text style={extraInfoStyles.messageNotSentText}>
        {Strings.RATE_LIMIT_EXCEEDED_MESSAGE}
      </Text>
    </View>
  );
};
