import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  cacheKeys,
  getRefreshToken,
  getToken,
  getUserData,
  logOut,
  store,
  useCreateUserMutation,
} from '@zonofi/store';
import { useDispatch } from 'react-redux';

export const HomeScreen: React.FC<HomeStackNavProps<'HomeScreen'>> = ({
  navigation,
}) => {
  const dispatch = useDispatch();
  const user = getUserData(store.getState());
  const token = getToken(store.getState())
  const rtoken = getRefreshToken(store.getState())
  console.log(user,token,rtoken, 'VERIFYYOTP');

  return (
    <View
      style={{
        flex: 1,
        height: 100,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TouchableOpacity
        onPress={() => {
          dispatch(logOut());
        }}
      >
        <Text>HomeScreen</Text>
      </TouchableOpacity>
    </View>
  );
};
