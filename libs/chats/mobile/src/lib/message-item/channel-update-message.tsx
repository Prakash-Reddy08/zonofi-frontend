import React from 'react';
import { ChannelUpdateMessageProps, chatStyles } from '@zonofi/chats-common';
import { StyleSheet, View } from 'react-native';
import { Text } from '../text';

export const ChannelUpdateMessage: React.FC<ChannelUpdateMessageProps> = ({
  text,
  updateTime,
}) => {
  return (
    <View style={[styles.container]}>
      <Text style={[chatStyles.fontRegular12Secondary]}>
        {text}
        {' at '}
        {updateTime}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 4 },
  text: { textAlign: 'center' },
});
