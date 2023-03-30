import { Api } from "../../api";
import {
    GetInvoicesRequest,
    GetInvoicesResponse,
    InvoicesResponse,
    AuthorizationTokenRequest,
    deleteInvoiceRequest,
    retryInvoiceRequest,
    cancelInvoiceRequest
} from './model'

export const eInvoicesApi = Api.injectEndpoints({
    endpoints: (builder) => ({
      getInvoicesFromServer: builder.query<GetInvoicesResponse, GetInvoicesRequest>({
      query(params: GetInvoicesRequest ) {
          const {workspaceId,  ...otherParams} = params
        return {
          url: `invoiceservice/invoices/${workspaceId}`,
          params: otherParams,
          method: 'GET',
        };
      },
      transformResponse: (response: InvoicesResponse, meta, arg) => {
        return {
          invoices: response,
          pageNo: arg.pageNo,
          sortBy: arg.sortBy,
        };
      },
    }),
    getAuthorizationToken: builder.query<{token : string}, AuthorizationTokenRequest>({
      query(params) {
          const {workspaceId} = params
        return {
          url: `login/${workspaceId}`,
          method: 'GET',
        };
      },
    }),
    getUploadInvoiceHistory: builder.query<unknown, any>({
      query(params) {
        return {
          url: `api/batches/list`,
          params: params,
          method: 'GET',
        };
      },
    }),
    deleteInvoice: builder.mutation<string, deleteInvoiceRequest>({
      query(params) {
          const {workspaceId, id} = params
        return {
          url: `invoiceservice/invoices/${workspaceId}/${id}`,
          method: 'DELETE',
          body: id,
        };
      },
      transformResponse(response, meta, arg) {
        const id = arg.id
        return id
      },
    }),
    retryInvoice: builder.mutation<string, retryInvoiceRequest>({
      query(params) {
          const {workspaceId, id} = params
        return {
          url: `invoiceservice/invoices/retrysync/${workspaceId}/${id}`,
          method: 'POST',
          body: id,
        };
      },
    }),
    cancelInvoice: builder.mutation<string, cancelInvoiceRequest>({
      query(params) {
          const {workspaceId, id} = params
        return {
          url: `invoiceservice/invoices/cancel/${workspaceId}/${id}`,
          method: 'PUT',
          body: id,
        };
      },
      transformResponse(response, meta, arg) {
        const id = arg.id
        return id
      },
    }),
  }),
});

export const {
  useGetInvoicesFromServerQuery,
  useLazyGetInvoicesFromServerQuery,
  useGetAuthorizationTokenQuery,
  useLazyGetAuthorizationTokenQuery,
  useLazyGetUploadInvoiceHistoryQuery,
  useDeleteInvoiceMutation,
  useRetryInvoiceMutation,
  useCancelInvoiceMutation,
} = eInvoicesApi