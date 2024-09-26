import React from 'react';
import { useGetReplyForMessage, chatStyles } from '@zonofi/chats-common';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '../text';
import { messageInputStyles } from './styles';
import Icon from 'react-native-easy-icon';
import { theme } from '@zonofi/common';

export const ReplyTo: React.FC = () => {
  const {
    closeReplyView,
    markerColor,
    replyForText,
    showReplyView,
    originalSender,
  } = useGetReplyForMessage();

  if (!showReplyView) {
    return null;
  }

  return (
    <View style={[messageInputStyles.replyMsgRoot]}>
      <View
        style={[messageInputStyles.replyMsg, { borderLeftColor: markerColor }]}
      >
        <Text style={[chatStyles.fontSemiBold16, { color: markerColor }]}>
          {originalSender}
        </Text>
        <Text style={[chatStyles.fontRegular14Secondary]}>{replyForText}</Text>
      </View>
      <TouchableOpacity onPress={closeReplyView}>
        <Icon
          name={'close'}
          type={'material-community'}
          size={22}
          color={theme.text.secondary}
        />
      </TouchableOpacity>
    </View>
  );
};
