import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const FeedsScreen: React.FC<HomeStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  return (
    <TouchableOpacity>
      <Text>Feeds Screen</Text>
    </TouchableOpacity>
  );
};
