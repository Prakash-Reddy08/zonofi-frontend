import _ from 'lodash';
import { Api } from '../api/root-api';
import { dispatch } from '../root';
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
  UserSubscriptionResponse,
  UserSubscriptionRequest,
  UserPermissionsResponse,
  UserPermissionsRequest,
  SubscriptionRequest,
  SubscriptionResponse,
  ResendOTPRequest,
  ResendOTPResponse,
  AddMFAChannelRequest,
  AddMFAChannelResponse,
  PharmaAccessTokenResponse,
} from './model';
import {
  updateOtpValue,
  updateRefreshToken,
  updateToken,
  updatePharmaAccessToken,
  updateUserRoles,
  updateLoginTime,
} from './slice';
import moment from 'moment';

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
    resendOTP: build.mutation<ResendOTPResponse, ResendOTPRequest>({
      query: (ResendOTPRequest) => {
        return {
          url: 'resend-otp',
          body: ResendOTPRequest,
          method: 'POST',
        };
      },
    }),
    getMappedWorkspacesForSupportUser: build.mutation<any, any>({
      query(arg) {
        return {
          url: `admin/user/${arg.supportUserId}`,
          method: 'GET',
        };
      },
      // async onQueryStarted(request, { dispatch, queryFulfilled }) {
      //   queryFulfilled
      //     .then((response) => {
      //       console.log('this is verify otp response', response);
      //       if (response?.data?.role === 'support') {
      //         dispatch(
      //           userApi.endpoints.getMappedWorkspacesForSupportUser.initiate({
      //             supportUserId: response?.data?.id,
      //           })
      //         );
      //       }

      //       !_.isEmpty(response?.data?.workspaceRoles) &&
      //         dispatch(updateUserRoles(response?.data?.workspaceRoles));
      //     })
      //     .catch((x) => {
      //       console.error(x);
      //     });
      // },
    }),
    verifyOTP: build.mutation<User, VerifyOTPRequest>({
      query: (VerifyOTPRequest) => {
        dispatch(updateOtpValue(VerifyOTPRequest));
        return {
          url: 'verifyotp',
          body: VerifyOTPRequest,
          method: 'POST',
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            console.log('this is verify otp response', response);
            if (response?.data?.token) {
              console.log('coming inside: ', response?.data?.token);
              if (response?.data?.role === 'support') {
                dispatch(
                  userApi.endpoints.getMappedWorkspacesForSupportUser.initiate({
                    supportUserId: response?.data?.id,
                  })
                );
              }
              if (response?.data?.role !== 'support') {
                dispatch(
                  userApi.endpoints.getUserPermissions.initiate({
                    roleSlugs: response?.data?.workspaceRoles || [],
                  })
                );
              }

              !_.isEmpty(response?.data?.workspaceRoles) &&
                dispatch(updateUserRoles(response?.data?.workspaceRoles));
              dispatch(updateLoginTime(moment().valueOf()));
              // setTimeout(() => {
              //   if (!_.isEmpty(response?.data?.workspaceRoles)) {
              //     dispatch(
              //       userApi.endpoints.getUserPermissions.initiate({
              //         roleSlugs: response?.data?.workspaceRoles || [],
              //       })
              //     );
              //   } else {
              //     dispatch(
              //       userApi.endpoints.getUserPermissions.initiate({
              //         roleSlugs: response?.data?.workspaceRoles || [],
              //       })
              //     );
              //   }
              // }, 0);
            }
          })
          .catch((x) => {
            console.error(x);
          });
      },
    }),
    addMfaChannel: build.mutation<AddMFAChannelResponse, AddMFAChannelRequest>({
      query(arg) {
        return {
          url: 'change/sendOtp',
          method: 'POST',
          body: arg,
        };
      },
    }),
    verifyOTPPrincipalInvite: build.mutation<User, VerifyOTPRequest>({
      query: (VerifyOTPRequest) => {
        dispatch(updateOtpValue(VerifyOTPRequest));
        return {
          url: 'verifyotp',
          body: VerifyOTPRequest,
          method: 'POST',
        };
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
    getUserPermissions: build.mutation<
      UserPermissionsResponse[],
      UserPermissionsRequest
    >({
      query: (UserPermissionsRequest) => {
        return {
          url: 'workspaces/roles/details',
          body: UserPermissionsRequest,
          method: 'POST',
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
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(updateToken(response.data.token));
          dispatch(updateRefreshToken(response.data.refreshToken));
        });
      },
    }),
    getPharmaAccessToken: build.mutation<
      PharmaAccessTokenResponse,
      {
        username: string;
        password: string;
      }
    >({
      query: (args) => {
        return {
          url: 'http://mum-dev-pc-load-balancer-1018024815.ap-south-1.elb.amazonaws.com/api/auth/login',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams(args).toString(),
          method: 'POST',
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(updatePharmaAccessToken(response.data.access_token));
        });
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
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            response?.data?.workspaceRoles &&
              dispatch(updateUserRoles(response?.data?.workspaceRoles));
          })
          .catch((x) => {
            console.error(x);
          });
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
    userSubscription: build.query<
      UserSubscriptionResponse[],
      UserSubscriptionRequest
    >({
      query(arg) {
        return {
          url: `app/list/${arg.workspaceId}`,
          method: 'GET',
        };
      },
    }),
    subscribeApp: build.mutation<SubscriptionResponse, SubscriptionRequest>({
      query(arg) {
        return {
          url: `apps/subscribe/${arg.workspaceId}`,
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
  useResendOTPMutation,
  useVerifyOTPMutation,
  useAddMfaChannelMutation,
  useVerifyOTPPrincipalInviteMutation,
  useUpdateFCMTokenMutation,
  useLazyGetUserQuery,
  useLazyGetUserV2Query,
  useGetUserQuery,
  useLoginOnBehalfMutation,
  useUpdateUserMutation,
  useRegenerateTokenMutation,
  useUserSendOtpMutation,
  useLogoutMutation,
  useLazyUserSubscriptionQuery,
  useGetUserPermissionsMutation,
  useSubscribeAppMutation,
  useGetMappedWorkspacesForSupportUserMutation,
  useGetPharmaAccessTokenMutation,
} = userApi;
