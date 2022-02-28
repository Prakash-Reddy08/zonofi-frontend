import { ListInvoices } from '.';
import { zonoApi } from '../api';
import { workspaceDetails, InvoiceBysellerRequest } from './invoice-model';

interface PartyBookRequest {
  buyerWorkspaceId?: string;
  sellerWorkspaceId?: string;
}

export const invoiceApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getInvoice: builder.query({
      query: (PartyBookRequest: PartyBookRequest) => ({
        url: `invoiceservice/partyAccountBook/balanceBySeller`,
        params: PartyBookRequest,
        method: 'GET',
      }),
      providesTags: ['PartyAccountBook'],
    }),
    getInvoiceDetailsBySeller: builder.query<ListInvoices, InvoiceBysellerRequest>({
      query: (InvoiceBysellerRequest: InvoiceBysellerRequest) => ({
        url: `invoiceservice/invoiceBySeller`,
        params: InvoiceBysellerRequest,
        method :'GET',
      }),
      providesTags : ['Invoice']
  }),
    getWorkSpaceDetailsById: builder.query<workspaceDetails, string>({
      query: (workSpaceId) => `workspaces/${workSpaceId}`,
      providesTags: ['WorkSpaceDetails'],
    }),
  }),
  overrideExisting: true,
});

export const { useGetInvoiceQuery, useLazyGetInvoiceQuery ,useGetWorkSpaceDetailsByIdQuery, useLazyGetWorkSpaceDetailsByIdQuery ,useGetInvoiceDetailsBySellerQuery, useLazyGetInvoiceDetailsBySellerQuery } =
  invoiceApi;
