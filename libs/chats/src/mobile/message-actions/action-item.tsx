import React from 'react';
import { chatStyles, ChatSVGS, MessageActionInterface } from '../../common';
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
      {Icon && <Icon height={20} color={theme.text.primary} />}
      <Text style={[chatStyles.fontSemiBold14Primary]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: { gap: 4, padding: 8 },
});
