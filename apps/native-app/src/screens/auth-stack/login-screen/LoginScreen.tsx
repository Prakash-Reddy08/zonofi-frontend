import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React, { useCallback, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import {
  RootState,
  sliceCacheKeys,
  useCreateUserMutation,
  useLazySendOtpQuery,
  UserAuthResponse,
} from '@zonofi/store';
import { AnyAction, ThunkDispatch } from '@reduxjs/toolkit';
import { connect, useSelector } from 'react-redux';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  const [getOtpQuery, otpResponse, lastPromisInfo] = useLazySendOtpQuery();
  const [createUser, result] = useCreateUserMutation({
    fixedCacheKey: sliceCacheKeys.USER_AUTH,
  });
  const [otpp, setotpp] = useState('');

  useEffect(() => {
    if (otpResponse.data) {
      setotpp(otpResponse.data.otp);
    }
  }, [otpResponse]);

  console.log(otpResponse, 'RESULT');
  console.log(result, 'VERIFY');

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
          getOtpQuery({ mobileNumber: '0918888888888' });
        }}
      >
        <Text>sendotp</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          createUser({ mobileNumber: '0918888888888', otp: otpp.toString() });
        }}
      >
        <Text>verifyOtp</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          //  console.log(userData)
        }}
      >
        <Text>getujser</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          navigation.navigate(ROUTES.OTP_SCREEN);
        }}
      >
        <Text>LoginScreen</Text>
      </TouchableOpacity>
    </View>
  );
};