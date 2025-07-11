import {
  chatStyles,
  getEmojiFromUnicode,
  MessageReactionProps,
} from '@zonofi/chats-common';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { conversationStyles } from '../styles';
import { colors } from '@zonofi/common';

export const MessageReactions: React.FC<MessageReactionProps> = ({
  reactions,
}) => {
  return (
    <View
      style={[conversationStyles.flexRowAlCenterJcCenter, styles.container]}
    >
      {reactions.map(({ emoji, count }) => (
        <View style={styles.reactionContainer} key={emoji}>
          <Text
            style={[chatStyles.fontRegular12, { color: colors.textPrimary }]}
          >
            {getEmojiFromUnicode(emoji)}
            {count > 1 ? count : ''}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 4, marginHorizontal: 16, marginTop: -12 },
  reactionContainer: {
    backgroundColor: colors.white,
    borderColor: colors.mistGray,
    borderWidth: 1,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 5,
  },
});
