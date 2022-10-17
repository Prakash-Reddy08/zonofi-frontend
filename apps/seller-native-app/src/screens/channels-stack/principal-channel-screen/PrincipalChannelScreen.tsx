import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const PrincipalChannelScreen: React.FC<
  ChannelsStackNavProps<'PrincipalChannelScreen'>
> = ({ navigation }) => {
  return (
    <TouchableOpacity>
      <Text>Principal Channel Screen</Text>
    </TouchableOpacity>
  );
};
