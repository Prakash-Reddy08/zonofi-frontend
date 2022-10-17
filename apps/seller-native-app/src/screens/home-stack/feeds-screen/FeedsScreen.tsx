import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const FeedsScreen: React.FC<HomeStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  return (
    <View style={{ flex: 1, backgroundColor: 'green' }}>
      <TouchableOpacity>
        <Text>Feeds Screen</Text>
      </TouchableOpacity>
    </View>
  );
};
