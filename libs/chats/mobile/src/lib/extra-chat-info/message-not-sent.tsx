import { ChatSVGS } from '@zonofi/chats-common';
import React from 'react';
import { View, Text } from 'react-native';
import { extraInfoStyles } from './styles';
import { i18nService } from '@zonofi/i18n';

export const MessageNotSent: React.FC = () => {
  return (
    <View
      style={[extraInfoStyles.extraChatInfo, extraInfoStyles.messageNotSent]}
    >
      <ChatSVGS.MsgFailed />
      <Text style={extraInfoStyles.messageNotSentText}>
        {i18nService.t('chats:RATE_LIMIT_EXCEEDED_MESSAGE')}
      </Text>
    </View>
  );
};
