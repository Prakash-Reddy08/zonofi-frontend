import { Api } from '../api';
import { AddCustomerRequest, AddCustomerResponse } from './model';

export const addCustomerApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    addCustomerDetails: builder.mutation<
      AddCustomerResponse,
      AddCustomerRequest
    >({
      query(params) {
        return {
          url: `send/principalinvites`,
          method: 'POST',
          body: params,
        };
      },
    }),
  }),
});

export const { useAddCustomerDetailsMutation } = addCustomerApi;
