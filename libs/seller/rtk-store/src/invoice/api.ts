import { sellerApi } from '../api';
import {
  InvoiceBysellerRequest,
  ListInvoices,
  workspaceDetails,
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
  }),
});

export const {
  useGetInvoiceDetailsBySellerMutation,
  useLazyGetWorkSpaceDetailsByIdQuery,
} = invoiceApi;
