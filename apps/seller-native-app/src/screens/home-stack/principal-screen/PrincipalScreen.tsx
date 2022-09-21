import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const PrincipalScreen: React.FC<
  HomeStackNavProps<'PrincipalScreen'>
> = ({ navigation }) => {
  return (
    <View style={{ flex: 1, backgroundColor: 'blue' }}>
      <TouchableOpacity>
        <Text>Principal Screen</Text>
      </TouchableOpacity>
    </View>
  );
};
