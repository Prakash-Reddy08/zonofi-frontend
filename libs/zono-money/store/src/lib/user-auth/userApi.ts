import {
  DocumentRequest,
  DocumentResponse,
  RecordEngagementRequest,
  RecordEngagementResponse,
  SendOtpResponse,
  UserAuthResponse,
  ValidateGstInRequest,
  ValidateGstInResponse,
} from '.';
import { zonoApi } from '../api';

interface sendOtpParams {
  mobileNumber: string;
  isResend: boolean;
}

interface verifyOtpParams {
  mobile: string;
  otp: string;
  inviteId?: string;
  changeRequest?: boolean;
}

interface UserAuthMutationResponse extends UserAuthResponse {
  alertMessage?: string;
  loginAttemptsLeftmessage?: string;
  message?: string;
  attemptsLeft?: number;
}

export const userApi = zonoApi.injectEndpoints({
  endpoints: (build) => ({
    sendOtp: build.query<SendOtpResponse, sendOtpParams>({
      query: (args) => {
        const { mobileNumber, isResend } = args;

        return isResend
          ? {
              url: 'sendotp',
              body: { mobile: mobileNumber, loginType: 'RESEND' },
              method: 'POST',
            }
          : {
              url: 'sendotp',
              body: { mobile: mobileNumber },
              method: 'POST',
            };
      },
    }),
    createUser: build.mutation<UserAuthMutationResponse, verifyOtpParams>({
      query: (verifyOtpParams) => {
        return {
          url: 'buyer/verifyotp',
          body: verifyOtpParams,
          method: 'POST',
        };
      },
      invalidatesTags: ['User'],
    }),
    getGuestToken: build.query<string, { inviteId: string }>({
      query: (input) => ({
        url: `user/guestToken/${input?.inviteId}`,
        method: 'GET',
        responseHandler: (response) => response.text(),
      }),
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
  }),
  overrideExisting: false,
});

export const {
  useLazySendOtpQuery,
  useCreateUserMutation,
  useLazyGetGuestTokenQuery,
  useLazyValidateKycGstQuery,
  useLazyGetDocumentsQuery,
  useRecordEngagementMutation,
} = userApi;
