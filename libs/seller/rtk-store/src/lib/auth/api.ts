import { Api } from '../../lib';
import {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  User,
  FCMTokenRequest,
  FCMTokenResponse,
  UpdateUserResponse,
  UpdateUserRequest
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
    getUser: build.query<User, void>({
      query: () => {
        return {
          url: 'users/me',
          method: 'GET',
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
    updateUser: build.mutation<
    UpdateUserResponse, 
    UpdateUserRequest
    >({
      query: (updateUserRequest: UpdateUserRequest) => {
        return {
          url: 'user',
          body: updateUserRequest,
          method: 'PUT',
        };
      },
      transformResponse: (response, meta, arg) => {
        return {
          userObj: {...arg},
          response: response,
        }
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
} = userApi;
