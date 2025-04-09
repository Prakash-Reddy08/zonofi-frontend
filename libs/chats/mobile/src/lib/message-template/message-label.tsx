import { isEmpty } from 'lodash';
import { MessageLabelProps } from '@zonofi/chats-common';
import React from 'react';
import { theme } from '@zonofi/common';
import { View } from 'react-native';
import { Text } from '../text';
import { StyleSheet } from 'react-native';

export const MessageLabel: React.FC<MessageLabelProps> = ({ text }) => {
  if (isEmpty(text)) return null;
  return (
    <View style={[styles.tagStyle]}>
      <Text style={[styles.tagTextStyle, theme.fontConfig.semiBold]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tagStyle: {
    position: 'absolute',
    zIndex: 10,
    backgroundColor: 'rgb(250, 196, 183)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    top: 10,
  },
  tagTextStyle: {
    fontSize: 10,
    color: 'rgb(123, 56, 38)',
  },
});
