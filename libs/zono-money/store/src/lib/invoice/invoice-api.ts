import { zonoApi } from '../api';
import {
  InvoiceDetailsRequest,
  Invoice,
  InvoiceList,
  InvoiceRequest,
} from './invoice-model';

export const invoiceApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getInvoiceDetails: builder.query<Invoice, InvoiceDetailsRequest>({
      query(arg) {
        const { invoiceId, ...params } = arg;
        return {
          url: `invoiceservice/invoice/${invoiceId}?includePayment=true`,
          method: 'GET',
          params: params,
        };
      },
    }),
    downloadOrderInvoice: builder.mutation<
      string,
      { workspaceId: string; body: any }
    >({
      query(args) {
        return {
          url: `invoiceservice/invoices/download/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
          method: 'POST',
          body: args.body,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    getAllInvoice: builder.mutation<InvoiceList, InvoiceRequest>({
      query(arg) {
        const { workspaceId, body, ...params } = arg;
        return {
          url: `invoiceservice/invoices/all/${workspaceId}`,
          method: 'POST',
          body: body || {},
          params: params,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetInvoiceDetailsQuery,
  useGetAllInvoiceMutation,
  useDownloadOrderInvoiceMutation,
} = invoiceApi;
