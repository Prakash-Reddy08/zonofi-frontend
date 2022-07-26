import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { View, TouchableOpacity, Text } from 'react-native';

export const SettingsScreen: React.FC<
  BottomNavigationStackNavProps<'SettingsScreen'>
> = () => {
  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          dispatch(fieldCollectionLogOut());
        }}
      >
        <Text>{'logOut'}</Text>
      </TouchableOpacity>
    </View>
  );
};
