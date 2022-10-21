import { sellerApi } from '../api';
import {
  workspaceDetails,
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
    getWorkSpaceDetailsById: builder.query<workspaceDetails, string>({
      query: (workSpaceId) => `guest/workspace/${workSpaceId}`,
      providesTags: ['WorkSpaceDetails'],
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
  useLazyGetWorkSpaceDetailsByIdQuery,
  useGetAccountDetailsMutation,
} = invoiceApi;
