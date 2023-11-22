import { Api, onAuthSuccess } from '../../lib';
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
      query: ({ forPrincipalInvite, ...params }) => {
        return {
          url: 'verifyotp',
          body: params,
          method: 'POST',
        };
      },
      async onQueryStarted(
        { forPrincipalInvite, ...params },
        { dispatch, queryFulfilled }
      ) {
        try {
          const { data } = await queryFulfilled;
          if (_.isNil(forPrincipalInvite) || forPrincipalInvite === false) {
            dispatch(onAuthSuccess(data));
          }
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
      // builder.addMatcher(
      //   userApi.endpoints.verifyOTP.matchFulfilled,
      //   (state, action) => {
      //     userSlice.caseReducers.onAuthSuccess(state, action);
      //   }
      // )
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
    updateFCMToken: build.mutation<FCMTokenResponse, FCMTokenRequest>({
      query: (FCMTokenRequest) => {
        return {
          url: 'communication/fcm/details',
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
    userSendOtp: build.mutation<SendOTPResponse, UserSendOtpRequest>({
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
} = userApi;
