import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React, { useCallback, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ROUTES } from '@zonofi/helpers';
import {
  RootState,
  useCreateUserMutation,
  useLazySendOtpQuery,
  useLazyVerifyOtpQuery,
  userAuthOperations,
  UserAuthResponse,
} from '@zonofi/state';
import { AnyAction, ThunkDispatch } from '@reduxjs/toolkit';
import { connect, useSelector } from 'react-redux';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  const [trigger1, resultOtpData, lastPromisInfo] = useLazySendOtpQuery();
//   const [verifyOtp, verfiyResultData, last] = useLazyVerifyOtpQuery();
//@ts-ignore
const [trigger,result] = useCreateUserMutation({ fixedCacheKey: "myCacheKey" })
  const [otpp, setotpp] = useState('');
  console.log(resultOtpData);

  useEffect(() => {
    if (resultOtpData.data) {
      setotpp(resultOtpData.data.otp);
    }
  }, [resultOtpData]);

  console.log(resultOtpData, 'RESULT')
  console.log(result, 'VERIFY')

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
          trigger1({ mobileNumber: '0918888888888' });
        }}
      >
        <Text>sendotp</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          trigger({ mobileNumber: '0918888888888', otp: otpp.toString() });
          //  setTimeout(() => {
          //     onVeriftOtp(verfiyResult.data)
          //  }, 200);
          //  console.log(userData)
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

const mapStateToProps = (state: RootState) => {
  return {
    userData: userAuthOperations.userSelectors.getUserData(state),
  };
};

const mapDispatchToProps = (
  dispatch: ThunkDispatch<RootState, void, AnyAction>
) => {
  return {
    onVeriftOtp: (userData: UserAuthResponse) => {
      dispatch(userAuthOperations.onAuthSuccess(userData));
    },
  };
};
