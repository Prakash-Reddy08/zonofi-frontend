import React from 'react';
import { BottomNavigationStackNavProps } from '../../../navigation';
import { Text, TouchableOpacity, View } from 'react-native';
import { Strings } from '@zonofi/helpers';
import { useDispatch } from 'react-redux';
import { fieldCollectionLogOut, resetRoutesData } from '@zonofi/store';

export const DayBookScreen: React.FC<
  BottomNavigationStackNavProps<'DayBookScreen'>
> = () => {
  const dispatch = useDispatch();
  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          dispatch(fieldCollectionLogOut());
          dispatch(resetRoutesData());
        }}
      >
        <Text style={{ color: 'black' }}>{Strings.LOG_OUT}</Text>
      </TouchableOpacity>
    </View>
  );
};
