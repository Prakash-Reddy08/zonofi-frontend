import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const CustomerScreen: React.FC<
  ChannelsStackNavProps<'CustomerScreen'>
> = ({ navigation }) => {
  return (
    <TouchableOpacity>
      <Text>Customer Screen</Text>
    </TouchableOpacity>
  );
};
