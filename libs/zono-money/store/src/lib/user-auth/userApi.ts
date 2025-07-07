import {
  DocumentRequest,
  DocumentResponse,
  RecordEngagementRequest,
  RecordEngagementResponse,
  ValidateGstInRequest,
  ValidateGstInResponse,
  Workspace,
} from './userAuth.interface';
import { zonoApi } from '../api';

export const userApi = zonoApi.injectEndpoints({
  endpoints: (build) => ({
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
  }),
  overrideExisting: false,
});

export const {
  useLazyValidateKycGstQuery,
  useLazyGetDocumentsQuery,
  useRecordEngagementMutation,
  useLazyGetWorkspaceQuery,
} = userApi;
