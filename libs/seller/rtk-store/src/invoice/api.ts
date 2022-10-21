import { sellerApi } from '../api';
import {
  AccountDetailsRequest,
  AccountDetailsResponse,
  CustomerDetailsRequest,
  CustomerDetailsResponse,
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
    getCustomerDetails: builder.mutation<
      CustomerDetailsResponse,
      CustomerDetailsRequest
    >({
      query(CustomerDetailsRequest: CustomerDetailsRequest) {
        return {
          url: `invoiceservice/partyAccountBook/balanceBySeller`,
          method: 'GET',
          params: CustomerDetailsRequest,
        };
      },
    }),
  }),
});

export const {
  useGetInvoiceDetailsBySellerMutation,
  useGetAccountDetailsMutation,
  useGetCustomerDetailsMutation,
} = invoiceApi;
