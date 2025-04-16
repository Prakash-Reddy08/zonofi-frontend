import { ChatActionItems, chatStyles } from '@zonofi/chats-common';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { conversationStyles } from '../styles';
import { TouchableEvent } from '../touchable-event';
import Icon from 'react-native-easy-icon';
import { colors } from '@zonofi/common';

interface MoreActionsItemProps extends Partial<ChatActionItems> {
  onClose: () => void;
}

export const MoreActionsItem: React.FC<MoreActionsItemProps> = ({
  title,
  onPress,
  onClose,
  eventType,
}) => {
  const onItemPress = () => {
    onPress && onPress();
    onClose();
  };
  return (
    <TouchableEvent
      eventType={eventType}
      onPress={onItemPress}
      style={[conversationStyles.flexRowAlCenterJcSpaceBetn, styles.container]}
    >
      <Text style={[chatStyles.fontMedium16Primary]}>{title}</Text>
      <Icon
        type="antdesign"
        name="right"
        size={16}
        color={colors.textPrimary}
      />
    </TouchableEvent>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
