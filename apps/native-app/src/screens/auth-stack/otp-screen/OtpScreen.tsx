import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import {
  cacheKeys,
  RootState,
  useCreateUserMutation,
  userApi,
  zonoApi,
} from '@zonofi/store';
import { useDispatch, useSelector } from 'react-redux';

interface OtpScreen {}

export const OtpScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
}) => {
  // const [trigger, result] = useCreateUserMutation({
  //   fixedCacheKey: cacheKeys.USER_AUTH,
  // });
  // const dispatch = useDispatch();

  // console.log(result, 'VERIFYYOTP');
  // trigger({mobileNumber: '',otp: ''})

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
          navigation.navigate(ROUTES.HOMESTACK);
        }}
      >
        <Text>OtpScreen</Text>
      </TouchableOpacity>
    </View>
  );
};
