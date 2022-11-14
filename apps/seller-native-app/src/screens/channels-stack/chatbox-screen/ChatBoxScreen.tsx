import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const ChatBoxScreen: React.FC<
  ChannelsStackNavProps<'ChatBoxScreen'>
> = ({ navigation }) => {
  return (
    <TouchableOpacity>
      <Text>Customer Screen</Text>
    </TouchableOpacity>
  );
};
