import { ListInvoices } from '.';
import { zonoApi } from '../api';
import {
  workspaceDetails,
  InvoiceBysellerRequest,
  PartyAccountBookRequest,
  PartyAccountBookResponse,
  InvoiceResponse,
  SellerInvoiceRequest,
  SellerInvoiceResponse,
  BuyerPartyBookAccountResponse,
  BuyerPartyBookAccountRequest,
} from './invoice-model';

export const invoiceApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getPatyBookAccount: builder.query<
      PartyAccountBookResponse,
      {PartyAccountBookRequest : PartyAccountBookRequest, canUpdatePayment?: boolean}
    >({
      query: (arg) => ({
        url: `invoiceservice/partyAccountBook/balanceBySeller`,
        params: arg.PartyAccountBookRequest,
        method: 'GET',
      }),
      providesTags: ['PartyAccountBook'],
    }),
    getInvoiceDetailsBySeller: builder.query<
      ListInvoices,
      InvoiceBysellerRequest
    >({
      query: (InvoiceBysellerRequest: InvoiceBysellerRequest) => ({
        url: `invoiceservice/invoiceBySeller`,
        params: InvoiceBysellerRequest,
        method: 'GET',
      }),
      providesTags: ['Invoices'],
    }),
    getWorkSpaceDetailsById: builder.query<workspaceDetails, string>({
      query: (workSpaceId) => `workspaces/${workSpaceId}`,
      providesTags: ['WorkSpaceDetails'],
    }),
    getInvoiceById: builder.query<InvoiceResponse, string>({
      query: (invoiceId) => `invoiceservice/invoice/${invoiceId}`,
      providesTags: ['Invoice'],
    }),
    getInvoiceBySeller: builder.query<
      SellerInvoiceResponse,
      SellerInvoiceRequest
    >({
      query: (SellerInvoiceRequest: SellerInvoiceRequest) => ({
        url: `invoiceservice/invoice/balanceSellerwise`,
        params: SellerInvoiceRequest,
        method: 'GET',
      }),
    }),
    getPartyAccountBookDataByBuyerId: builder.query<
      BuyerPartyBookAccountResponse,
      BuyerPartyBookAccountRequest
    >({
      query: (BuyerPartyBookAccountRequest: BuyerPartyBookAccountRequest) => ({
        url: `invoiceservice/partyAccountBook/balance`,
        params: BuyerPartyBookAccountRequest,
        method: 'GET',
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetPatyBookAccountQuery,
  useGetWorkSpaceDetailsByIdQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
  useGetInvoiceDetailsBySellerQuery,
  useLazyGetInvoiceDetailsBySellerQuery,
  useLazyGetInvoiceByIdQuery,
  useLazyGetInvoiceBySellerQuery,
  useLazyGetPartyAccountBookDataByBuyerIdQuery
} = invoiceApi;
