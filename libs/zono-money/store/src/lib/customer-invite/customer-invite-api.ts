import { zonoApi } from '../api';
import { CustomerInviteResponse } from './customer-invite.interface';

export const customerInviteApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerInviteDetails: builder.query<CustomerInviteResponse, string>({
      query: (id) => ({
        url: `invite/${id}`,
        method: 'GET',
      }),
      providesTags: ['CustomerInvite'],
    }),
    getCustomerInviteDetailsNew: builder.query<
      CustomerInviteResponse,
      { id: string; sellerWorkspaceId: string }
    >({
      query: ({ id, sellerWorkspaceId }) => ({
        url: `hub/orgs/api/customer/${id}`,
        method: 'GET',
        params: {
          includeInviteDetails: true,
          sellerWorkspaceId,
        },
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetCustomerInviteDetailsQuery,
  useLazyGetCustomerInviteDetailsQuery,
  useLazyGetCustomerInviteDetailsNewQuery,
} = customerInviteApi;
