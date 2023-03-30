import { Api } from '../../lib';
import {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  User,
  FCMTokenRequest,
  FCMTokenResponse,
  UpdateUserResponse,
  UpdateUserRequest,
  Avatar
} from './model';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { createUUID} from '@zonofi/seller-helpers';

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
      transformResponse: (response: User, meta, arg) => {
        const user = {
          ...response,
        };
        let mediaItem: Avatar;
        if (response?.contentType) {
          mediaItem = {
            mediaID: createUUID(),
            channelID: '',
            userID: response?.id,
            mimeType: arg?.contentType ?? '',
            contentUrl: `${response.id}.${
              //@ts-ignore
              arg?.contentType.split('/')[1] ?? ''
            }`,
            contentType: 'image',
            isLoading: false,
            localPath: '',
            storageStatus: 'P',
            messageID: '',
          };
          user.avatar = mediaItem;
        }
        if (arg.successCallBack) arg.successCallBack();   
        return user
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
  useUpdateUserMutation,
} = userApi;
