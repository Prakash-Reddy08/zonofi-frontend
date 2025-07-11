import { ChatActionItems, chatStyles } from '@zonofi/chats-common';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { TouchableEvent } from '../touchable-event';
import { colors } from '@zonofi/common';

export const ActionButton: React.FC<Partial<ChatActionItems>> = ({
  title,
  onPress,
  eventType,
}) => {
  return (
    <TouchableEvent
      style={styles.container}
      eventType={eventType}
      onPress={onPress}
    >
      <Text style={[chatStyles.fontMedium14Highlight]}>{title}</Text>
    </TouchableEvent>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    backgroundColor: colors.lavenderWeb,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    flex: 1,
  },
});
