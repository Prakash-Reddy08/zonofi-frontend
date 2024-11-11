import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { Button, View } from 'react-native';
import { dispatch, logOut } from '@zonofi/seller-rtk-store';
import { Text } from '@zonofi/zono-app';

export const MoreOptionsScreen: React.FC<
  BottomNavigationStackNavProps<'MoreOptionsScreen'>
> = () => {
  return (
    <View>
      <Text>moreoptionsSCREEN</Text>
      <Button
        title="LOG OUT"
        onPress={() => {
          dispatch(logOut());
        }}
      />
    </View>
  );
};
