import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const MyChannelScreen: React.FC<
  ChannelsStackNavProps<'MyChannelScreen'>
> = ({ navigation }) => {
  return (
    <TouchableOpacity>
      <Text>My Channel Screen</Text>
    </TouchableOpacity>
  );
};
