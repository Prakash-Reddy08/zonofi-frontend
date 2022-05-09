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
    getPatyBookAccount: builder.mutation<PartyAccountBookResponse, PartyAccountBookRequest>({
      query(PartyAccountBookRequest : PartyAccountBookRequest) {
        return {
          url: `invoiceservice/partyAccountBook/balanceBySeller`,
          method: 'GET',
          params: PartyAccountBookRequest,
        }
      }
    }),
    getInvoiceDetailsBySeller: builder.mutation<ListInvoices, InvoiceBysellerRequest>({
      query(InvoiceBysellerRequest: InvoiceBysellerRequest) {
        return {
          url: `invoiceservice/invoiceBySeller`,
          method: 'GET',
          params: InvoiceBysellerRequest,
        }
      }
    }),
    getWorkSpaceDetailsById: builder.query<workspaceDetails, string>({
      query: (workSpaceId) => `workspaces/${workSpaceId}`,
      providesTags: ['WorkSpaceDetails'],
    }),
    getInvoiceById: builder.query<InvoiceResponse, {invoiceId : string, includePayment : boolean}>({
      query: (arg) => ({
        url: `invoiceservice/invoice/${arg.invoiceId}`,
        method: 'GET',
        params: { includePayment: arg.includePayment },
      }),
      providesTags: ['Payment'],
    }),
    getInvoiceBySeller: builder.mutation<SellerInvoiceResponse, SellerInvoiceRequest>({
      query(SellerInvoiceRequest: SellerInvoiceRequest) {
        return {
          url: `invoiceservice/invoice/balanceSellerwise`,
          method: 'GET',
          params: SellerInvoiceRequest,
        }
      }
    }),
    getPartyAccountBookDataByBuyerId: builder.mutation<BuyerPartyBookAccountResponse, BuyerPartyBookAccountRequest>({
      query(BuyerPartyBookAccountRequest: BuyerPartyBookAccountRequest) {
        return {
          url: `invoiceservice/partyAccountBook/balance`,
          method: 'GET',
          params: BuyerPartyBookAccountRequest,
        }
      }
    }),
    getDownloadReciept: builder.query<void,string>({
      query: (paymentId) => ({
        url: `invoiceservice/payments/download-receipt`,
        method: 'GET',
        params: {paymentId},
        headers: {
          'Accept': 'application/pdf',
          'Content-Type': 'application/pdf',
        },
      }),
      // providesTags: ['Payment'],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetPatyBookAccountMutation,
  useGetWorkSpaceDetailsByIdQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
  useLazyGetInvoiceByIdQuery,
  useGetInvoiceBySellerMutation,
  useGetPartyAccountBookDataByBuyerIdMutation,
  useGetInvoiceDetailsBySellerMutation,
  useLazyGetDownloadRecieptQuery,
  useGetDownloadRecieptQuery
} = invoiceApi;
