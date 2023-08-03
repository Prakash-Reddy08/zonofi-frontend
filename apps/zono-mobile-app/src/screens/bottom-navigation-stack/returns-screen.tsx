import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { View } from 'react-native';
import { Text } from 'react-native';

export const ReturnsScreen: React.FC<
  BottomNavigationStackNavProps<'ReturnsScreen'>
> = () => {
  return (
    <View>
      <Text>returnsSCREEN</Text>
    </View>
  );
};
