import { sellerApi } from '../api';
import {
  AccountDetailsRequest,
  AccountDetailsResponse,
  InvoiceBysellerRequest,
  ListInvoices,
} from './model';

export const invoiceApi = sellerApi.injectEndpoints({
  endpoints: (builder) => ({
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
});

export const {
  useGetInvoiceDetailsBySellerMutation,
  useGetAccountDetailsMutation,
} = invoiceApi;
