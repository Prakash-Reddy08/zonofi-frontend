import { globalStyles, ThreadsStackNavProps } from '@zonofi/zono-app';
import React from 'react';
import { View, Text } from 'react-native';

export const RouteCustomersScreen: React.FC<
  ThreadsStackNavProps<'RouteCustomersScreen'>
> = () => {
  return (
    <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
      <Text>RouteCustomersScreen</Text>
    </View>
  );
};
