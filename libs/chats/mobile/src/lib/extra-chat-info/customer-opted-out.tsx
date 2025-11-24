import { ChatSVGS } from '@zonofi/chats-common';
import React from 'react';
import { View, Text } from 'react-native';
import { extraInfoStyles } from './styles';
import { i18nService } from '@zonofi/i18n';

export const CustomerOptedOut: React.FC = () => {
  const parts: string[] =
    i18nService.t('chats:CUSTOMER_OPTED_OUT_MESSAGE').split(/(\*.*?\*)/g) || [];

  return (
    <View style={[extraInfoStyles.extraChatInfo, extraInfoStyles.optedOut]}>
      <ChatSVGS.Unsubscribe color="#ffffff" />
      {parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <Text key={index} style={extraInfoStyles.optedOutTextBold}>
              {part.slice(1, -1)}
            </Text>
          );
        } else {
          return (
            <Text key={index} style={extraInfoStyles.optedOutText}>
              {part}
            </Text>
          );
        }
      })}
    </View>
  );
};
