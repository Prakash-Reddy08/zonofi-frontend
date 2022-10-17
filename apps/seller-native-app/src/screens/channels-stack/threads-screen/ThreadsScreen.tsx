import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const ThreadsScreen: React.FC<
  ChannelsStackNavProps<'ThreadsScreen'>
> = ({ navigation }) => {
  return (
    <TouchableOpacity>
      <Text>Threads Screen</Text>
    </TouchableOpacity>
  );
};
