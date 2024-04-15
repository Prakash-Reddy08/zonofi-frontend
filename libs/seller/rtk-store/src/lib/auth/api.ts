import { Api } from '../api';
import { AppName, DevicePlatform } from '../helpers';
import { store } from '../root';
import {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  User,
  FCMTokenRequest,
  FCMTokenResponse,
  loginOnBehalfRequest,
  UserTokens,
  UserSendOtpRequest,
  OTPResponse,
} from './model';
import { getFCMToken, onAuthSuccess, storeFCMToken } from './slice';
import messaging from '@react-native-firebase/messaging';
import _ from 'lodash';

export const userApi = Api.injectEndpoints({
  endpoints: (build) => ({
    sendOTP: build.mutation<SendOTPResponse, SendOTPRequest>({
      query: (SendOTPRequest) => {
        return {
          url: 'sendotp',
          body: SendOTPRequest,
          method: 'POST',
        };
      },
    }),
    resendOTP: build.mutation<OTPResponse, SendOTPRequest>({
      query: (ResendOTPRequest) => {
        return {
          url: 'resend-otp',
          body: ResendOTPRequest,
          method: 'POST',
        };
      },
    }),
    verifyOTP: build.mutation<User, VerifyOTPRequest>({
      query: ({ forPrincipalInvite, fcmEnabled, ...params }) => {
        return {
          url: 'verifyotp',
          body: params,
          method: 'POST',
        };
      },
      async onQueryStarted(
        { forPrincipalInvite, fcmEnabled },
        { dispatch, queryFulfilled, getState }
      ) {
        try {
          const { data } = await queryFulfilled;

          if (_.isNil(forPrincipalInvite) || forPrincipalInvite === false) {
            dispatch(onAuthSuccess(data));
          }

          if (fcmEnabled && data.token) {
            const fcmDevicetoken = await messaging().getToken();
            const fcmReduxStoreToken = getFCMToken(store.getState());

            if (fcmDevicetoken !== fcmReduxStoreToken) {
              dispatch(
                userApi.endpoints.updateFCMToken.initiate({
                  appName: AppName.SELLER,
                  devicePlatform: DevicePlatform.ANDROID,
                  token: fcmDevicetoken,
                  userId: data.id,
                  deviceId: fcmDevicetoken,
                  sellerWorkspaceId: data.workspaceId || '',
                })
              );
              dispatch(storeFCMToken(fcmDevicetoken));
            }
          }
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    getUser: build.query<User, any>({
      query: (args) => {
        return {
          url: 'users/me',
          method: 'GET',
          params: args,
        };
      },
    }),
    getUserV2: build.query<User, any>({
      query: (args) => {
        return {
          url: 'users/me/v2',
          method: 'GET',
          params: args,
        };
      },
    }),
    updateFCMToken: build.mutation<FCMTokenResponse, FCMTokenRequest>({
      query: (FCMTokenRequest) => {
        return {
          url: '/hub/communication-v2/api/fcm',
          body: FCMTokenRequest,
          method: 'POST',
        };
      },
    }),
    loginOnBehalf: build.mutation<User, loginOnBehalfRequest>({
      query: (loginOnBehalfRequest) => {
        return {
          url: 'user/generateTokenonBehalf',
          body: loginOnBehalfRequest,
          method: 'POST',
        };
      },
    }),
    updateUser: build.mutation<any, any>({
      query(arg) {
        return {
          url: 'users',
          method: 'PUT',
          body: arg,
        };
      },
    }),
    regenerateToken: build.mutation<
      UserTokens,
      { refreshToken: string; token: string }
    >({
      query(arg) {
        return {
          url: 'regenerate/token',
          body: arg,
          method: 'POST',
        };
      },
    }),
    userSendOtp: build.mutation<OTPResponse, UserSendOtpRequest>({
      query(arg) {
        return {
          url: 'change/sendOtp',
          method: 'POST',
          body: arg,
        };
      },
    }),
    logout: build.mutation<any, void>({
      query() {
        return { url: 'logout', method: 'PUT' };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useSendOTPMutation,
  useVerifyOTPMutation,
  useUpdateFCMTokenMutation,
  useLazyGetUserQuery,
  useGetUserQuery,
  useLoginOnBehalfMutation,
  useUpdateUserMutation,
  useRegenerateTokenMutation,
  useUserSendOtpMutation,
  useLogoutMutation,
  useResendOTPMutation,
  useLazyGetUserV2Query,
} = userApi;
