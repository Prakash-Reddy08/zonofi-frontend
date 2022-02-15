import { zonoApi } from '../api';
import {
  CustomerInviteRequest,
  CustomerInviteResponse,
} from './customer-invite.interface';

export const customerInviteApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerInviteDeatils: builder.query<
      CustomerInviteResponse,
      CustomerInviteRequest
    >({
      query: (CustomerInviteRequest: CustomerInviteRequest) => ({
        url: `invites/customers`,
        params: CustomerInviteRequest,
        method: 'GET',
      }),
      transformResponse: (response: CustomerInviteResponse[]) => response[0],
      providesTags: ['CustomerInvite'],
    }),
  }),
  overrideExisting: true,
});

export const { useGetCustomerInviteDeatilsQuery,useLazyGetCustomerInviteDeatilsQuery } = customerInviteApi;
