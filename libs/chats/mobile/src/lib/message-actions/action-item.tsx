import React from 'react';
import {
  chatStyles,
  ChatSVGS,
  MessageActionInterface,
} from '@zonofi/chats-common';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from '../text';
import { conversationStyles } from '../styles';
import { theme } from '@zonofi/common';

export const ActionItem: React.FC<MessageActionInterface> = ({
  icon,
  onPress,
  title,
}) => {
  const Icon = ChatSVGS[icon];

  return (
    <TouchableOpacity
      style={[conversationStyles.flexRowAlCenter, styles.item]}
      onPress={onPress}
    >
      {Icon && <Icon height={28} width={28} color={theme.text.primary} />}
      <Text style={[chatStyles.fontRegular16Primary]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: { gap: 8, paddingVertical: 12, paddingHorizontal: 8 },
});
