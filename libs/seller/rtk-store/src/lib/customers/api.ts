import { Api } from '../../lib';
import {
  UpdateMobileRequest,
  CustomerRecords,
  CustomerSearchResponse,
} from './model';

export const customerApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    updateCustomerMobile: builder.mutation<string, UpdateMobileRequest>({
      query(arg) {
        const { inviteId, ...body } = arg;
        return {
          url: `customers/edit/${inviteId}`,
          body: body,
          method: 'PUT',
        };
      },
    }),
    getCustomerById: builder.query<
      CustomerRecords,
      { workspaceId: string; inviteId: string }
    >({
      query(arg) {
        return {
          url: `customers/${arg.workspaceId}`,
          params: { inviteId: arg.inviteId },
          method: 'GET',
        };
      },
    }),
    searchCustomer: builder.query<
      CustomerSearchResponse,
      { workspaceId: string; inviteId: string }
    >({
      query(arg) {
        return {
          url: `customers/search/${arg.workspaceId}`,
          params: { inviteId: arg.inviteId },
          method: 'GET',
        };
      },
    }),
  }),
});

export const {
  useUpdateCustomerMobileMutation,
  useLazyGetCustomerByIdQuery,
  useLazySearchCustomerQuery,
} = customerApi;
