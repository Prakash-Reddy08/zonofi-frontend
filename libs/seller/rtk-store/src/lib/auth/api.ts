import { Api } from '../../lib';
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
  UserSendOtpResponse,
} from './model';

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
    verifyOTP: build.mutation<User, VerifyOTPRequest>({
      query: (VerifyOTPRequest) => {
        return {
          url: 'verifyotp',
          body: VerifyOTPRequest,
          method: 'POST',
        };
      },
    }),
    getUser: build.query<
      User,
      {sellerWorkspaceId?: string; includeCFA?: boolean } 
    >({
      query: (params) => {
        return {
          url: 'users/me',
          method: 'GET',
          params,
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
} = userApi;
