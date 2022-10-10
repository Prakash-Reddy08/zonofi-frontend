import { sellerApi } from '../api';
import { AccountDetailsRequest, AccountDetailsResponse } from './model';

export const invoiceApi = sellerApi.injectEndpoints({
  endpoints: (builder) => ({
    getAccountDetails: builder.mutation<
      AccountDetailsResponse,
      AccountDetailsRequest
    >({
      query(AccountDetailsRequest: AccountDetailsRequest) {
        return {
          url: `invoiceservice/party/vaccount`,
          method: 'GET',
          params: AccountDetailsRequest,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useGetAccountDetailsMutation } = invoiceApi;
