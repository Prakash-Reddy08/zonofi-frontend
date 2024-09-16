import React from 'react';
import { ChannelUpdateMessageProps } from '../../common';
import { View } from 'react-native';
import { Text } from '../text';

export const ChannelUpdateMessage: React.FC<ChannelUpdateMessageProps> = ({
  text,
  updateTime,
}) => {
  return (
    <View>
      <Text>
        {text}
        {' ----- '}
        {updateTime}
      </Text>
    </View>
  );
};
