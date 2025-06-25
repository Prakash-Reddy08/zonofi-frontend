import { zonoApi } from '../api';
import {
  CustomerDetailRequest,
  CustomerDetailResponse,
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
  }),
  overrideExisting: true,
});

export const {
  useLazyGetActiveCustomersQuery,
  useExludeActiveCustomerMutation,
  useLazyGetCustomerDetailsQuery,
} = customerApi;
