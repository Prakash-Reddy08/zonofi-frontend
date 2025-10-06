import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { chatStyles } from '@zonofi/chats-common/styles';
import { conversationStyles } from '../styles';

export const InternalNoteLabel: React.FC = () => {
  return (
    <View style={conversationStyles.gap8}>
      <Text style={[chatStyles.fontSemiBold14Primary]}>Internal Note</Text>
      <View style={styles.dashedLine} />
    </View>
  );
};

const styles = StyleSheet.create({
  dashedLine: {
    borderBottomWidth: 1,
    borderColor: '#1d1d22',
    borderStyle: 'dashed',
  },
});
