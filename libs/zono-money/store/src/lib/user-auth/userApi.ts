import {
  DocumentRequest,
  DocumentResponse,
  RecordEngagementRequest,
  RecordEngagementResponse,
  ResendOTPRequest,
  ResendOTPResponse,
  SendOTPRequest,
  SendOTPResponse,
  UserData,
  UserPermissionsResponse,
  UserTokens,
  ValidateGstInRequest,
  ValidateGstInResponse,
  VerifyOTPRequest,
  Workspace,
} from './userAuth.interface';
import { zonoApi } from '../api';
import { dispatch } from '../root/ReduxStore.store';
import { updateLogInTracked, updateUserRoles } from './userAuth.slice';

export const userApi = zonoApi.injectEndpoints({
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
    verifyOTP: build.mutation<UserData, VerifyOTPRequest>({
      query: (VerifyOTPRequest) => {
        return {
          url: 'verifyotp',
          body: VerifyOTPRequest,
          method: 'POST',
        };
      },
    }),
    getUser: build.query<UserData, any>({
      query: (args) => {
        return {
          url: 'users/me',
          method: 'GET',
          params: args,
        };
      },
    }),
    regenerateToken: build.mutation<
      UserTokens,
      { refreshToken: string; token: string; workspaceId?: string }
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
    validateKycGst: build.query<ValidateGstInResponse, ValidateGstInRequest>({
      query(payload: ValidateGstInRequest) {
        const { gstNumber, sellerWorkspaceId } = payload;
        return {
          url: `/hub/orgs/api/validate/gst/${gstNumber}?sellerWorkspaceId=${sellerWorkspaceId}`,
          method: 'GET',
          params: {
            skipWorkspaceCheck: true,
            customerId: payload.customerId,
          },
        };
      },
    }),
    getDocuments: build.query<DocumentResponse[], DocumentRequest>({
      query(arg) {
        const { workspaceId, ...params } = arg;
        return {
          url: `hub/orgs/api/workspace/documents`,
          method: 'GET',
          params: { ...params, sellerWorkspaceId: workspaceId },
        };
      },
    }),

    recordEngagement: build.mutation<
      RecordEngagementResponse,
      RecordEngagementRequest
    >({
      query: (RecordEngagementRequest) => ({
        url: `/hub/communication-v2/api/communicate/engagement`,
        method: 'POST',
        body: RecordEngagementRequest,
      }),
    }),
    getWorkspace: build.query<Workspace[], void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
    }),
    getUserPermissions: build.query<UserPermissionsResponse[], void>({
      query: () => {
        dispatch(
          userApi.endpoints.trackEvent.initiate({
            eventType: 'log_in',
          })
        );
        return {
          url: 'workspaces/roles/details',
          method: 'GET',
        };
      },
    }),
    trackEvent: build.mutation<void, { eventType: 'log_in' }>({
      query(arg) {
        if (arg.eventType === 'log_in') {
          dispatch(updateLogInTracked(true));
        }
        return {
          url: `track`,
          method: 'POST',
          body: arg,
          keepalive: true,
        };
      },
    }),
    deleteDocument: build.query<DocumentResponse[], DocumentRequest>({
      query(arg) {
        const { workspaceId, ...params } = arg;
        return {
          url: `workspaces/documents/delete/${workspaceId}`,
          method: 'POST',
          params: params,
        };
      },
    }),
    uploadDocuments: build.mutation<{ presignedUrl: string }, DocumentRequest>({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `workspaces/documents/${workspaceId}`,
          method: 'POST',
          body: body,
        };
      },
    }),
  }),
  overrideExisting: false,
});

export const {
  useLazyValidateKycGstQuery,
  useLazyGetDocumentsQuery,
  useRecordEngagementMutation,
  useLazyGetWorkspaceQuery,
  useLazyGetUserPermissionsQuery,
  useTrackEventMutation,
  useLazyGetUserQuery,
  useRegenerateTokenMutation,
  useSendOTPMutation,
  useResendOTPMutation,
  useVerifyOTPMutation,
  useLazyDeleteDocumentQuery,
  useUploadDocumentsMutation,
} = userApi;
