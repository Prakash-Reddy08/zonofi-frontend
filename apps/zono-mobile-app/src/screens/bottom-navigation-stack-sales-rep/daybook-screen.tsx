import React from 'react';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { Text, View } from 'react-native';

export const DayBookScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'DayBookScreen'>
> = ({ navigation }) => {
  return (
    <View>
      <Text>DAYBOOK SCREEN</Text>
    </View>
  );
};
