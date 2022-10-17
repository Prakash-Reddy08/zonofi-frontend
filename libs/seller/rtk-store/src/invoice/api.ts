import { sellerApi } from '../api';
import {
  InvoiceBysellerRequest,
  ListInvoices,
  AccountDetailsRequest,
  AccountDetailsResponse,
} from './model';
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

    getInvoiceDetailsBySeller: builder.mutation<
      ListInvoices,
      InvoiceBysellerRequest
    >({
      query(InvoiceBysellerRequest: InvoiceBysellerRequest) {
        return {
          url: `invoiceservice/invoiceBySeller`,
          method: 'GET',
          params: InvoiceBysellerRequest,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetAccountDetailsMutation,
  useGetInvoiceDetailsBySellerMutation,
} = invoiceApi;
