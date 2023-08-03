import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { View } from 'react-native';
import { Text } from 'react-native';

export const CartScreen: React.FC<
  BottomNavigationStackNavProps<'CartScreen'>
> = () => {
  return (
    <View>
      <Text>CARTSCREEN</Text>
    </View>
  );
};
