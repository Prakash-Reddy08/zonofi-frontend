import { zonoApi } from '../api';
import {
  CustomerDetailRequest,
  CustomerDetailResponse,
  CustomerListRequest,
  CustomerListResponse,
  DocumentRequestHub,
  ExludeActiveCustomerRequest,
  GetActiveCustomersRequest,
  GetActiveCustomersResponse,
} from './customer-modal';

export const customerApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getActiveCustomers: builder.query<
      GetActiveCustomersResponse,
      GetActiveCustomersRequest
    >({
      query: (payload) => {
        return {
          url: `hub/communication-v2/api/active-users`,
          method: 'GET',
          params: {
            ...payload,
            workspaceId: payload.sellerWorkspaceId,
          },
        };
      },
    }),

    exludeActiveCustomer: builder.mutation<
      { status: string; statusCode: number },
      ExludeActiveCustomerRequest
    >({
      query: ({ inviteIds, ...params }) => ({
        url: `hub/orgs/api/agent/audience/update`,
        method: 'POST',
        params,
        body: { inviteIds },
      }),
    }),

    getCustomerDetails: builder.query<
      CustomerDetailResponse,
      CustomerDetailRequest
    >({
      query: (payload) => {
        return {
          url: `/hub/orgs/api/customer/details`,
          method: 'GET',
          params: payload,
        };
      },
    }),
    uploadWorkspaceDocuments: builder.mutation<
      { presignedUrl: string },
      DocumentRequestHub
    >({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `workspaces/documents/${workspaceId}`,
          method: 'POST',
          body: body,
        };
      },
    }),

    getCustomerList: builder.query<CustomerListResponse, CustomerListRequest>({
      query: (payload) => {
        const { workspaceId, ...params } = payload;
        return {
          url: `hub/orgs/api/customers/${workspaceId}`,
          method: 'GET',
          params: {
            ...params,
            sellerWorkspaceId: workspaceId,
          },
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetActiveCustomersQuery,
  useExludeActiveCustomerMutation,
  useLazyGetCustomerDetailsQuery,
  useUploadWorkspaceDocumentsMutation,
  useLazyGetCustomerListQuery,
} = customerApi;
