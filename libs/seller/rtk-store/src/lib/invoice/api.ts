import { Api, API } from '../../lib';
import {
  workspaceDetails,
  AccountDetailsRequest,
  AccountDetailsResponse,
  CustomerInvoicesRequest,
  CustomerInvoicesResponse,
  InvoiceBysellerRequest,
  ListInvoices,
  InvoiceAgingGraphDataResponse,
  GraphDataRequest,
  InvoiceReportsGraphDataResponse,
} from './model';

export const invoiceApi = Api.injectEndpoints({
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
    getCustomerInvoices: builder.mutation<
      CustomerInvoicesResponse,
      CustomerInvoicesRequest
    >({
      query(CustomerInvoicesRequest: CustomerInvoicesRequest) {
        return {
          url: `invoiceservice/partyAccountBook/balanceBySeller`,
          method: 'GET',
          params: CustomerInvoicesRequest,
        };
      },
    }),
  }),
});

export const invoiceGraphApi = API.injectEndpoints({
  endpoints: (builder) => ({
    getInvoiceAgingGraphData: builder.query<
    InvoiceAgingGraphDataResponse,
    GraphDataRequest
  >({
    query(params) {
      return {
        url: `api/reports/get-invoice-aging-report`,
        method: 'GET',
        params: params,
      };
    },
  }),
  getInvoiceDailyReportsGraphData: builder.query<
    InvoiceReportsGraphDataResponse,
    GraphDataRequest
  >({
    query(params) {
      return {
        url: `api/reports/get-daily-invoice-reports`,
        method: 'GET',
        params: params,
      };
    },
  }),
  })
})

export const {
  useGetInvoiceDetailsBySellerMutation,
  useLazyGetWorkSpaceDetailsByIdQuery,
  useGetAccountDetailsMutation,
  useGetCustomerInvoicesMutation,
} = invoiceApi;

export const {
  useGetInvoiceAgingGraphDataQuery,
  useLazyGetInvoiceAgingGraphDataQuery,
  useLazyGetInvoiceDailyReportsGraphDataQuery,
  useGetInvoiceDailyReportsGraphDataQuery,
} = invoiceGraphApi