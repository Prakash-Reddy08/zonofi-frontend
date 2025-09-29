import { ChatSVGS } from '@zonofi/chats-common';
import React from 'react';
import { View, Text } from 'react-native';
import { extraInfoStyles } from './styles';
import i18next from 'i18next';

export const MessageNotSent: React.FC = () => {
  return (
    <View
      style={[extraInfoStyles.extraChatInfo, extraInfoStyles.messageNotSent]}
    >
      <ChatSVGS.MsgFailed />
      <Text style={extraInfoStyles.messageNotSentText}>
        {i18next.t('chats:RATE_LIMIT_EXCEEDED_MESSAGE')}
      </Text>
    </View>
  );
};
