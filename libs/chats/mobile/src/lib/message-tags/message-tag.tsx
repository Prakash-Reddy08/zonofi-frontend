import {
  chatStyles,
  getMessageTagColor,
  messageSubTagTypes,
  messageTagTypes,
} from '@zonofi/chats-common';
import { colors } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MessageTagProps {
  displayName: string;
}

export const MessageTag: React.FC<MessageTagProps> = ({ displayName }) => {
  if (
    !([...messageTagTypes, ...messageSubTagTypes] as string[]).includes(
      displayName
    )
  )
    return null;
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: getMessageTagColor(displayName) },
      ]}
    >
      <Text style={[chatStyles.fontRegular10, { color: colors.white }]}>
        {`# ${startCase(camelCase(displayName))}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 2,
    paddingHorizontal: 4,
    borderRadius: 4,
    marginHorizontal: 1,
  },
});
