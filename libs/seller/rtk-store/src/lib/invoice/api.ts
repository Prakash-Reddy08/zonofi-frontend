import { getConfigValue } from '@zonofi/shared';
import { Api } from '../../lib';
import {
  workspaceDetails,
  AccountDetailsRequest,
  AccountDetailsResponse,
  CustomerInvoicesRequest,
  CustomerInvoicesResponse,
  InvoiceBysellerRequest,
  ListInvoices,
  InvoiceList,
  InvoiceRequest,
  UploadHistoryRequest,
  UploadHistoryResponse,
  CommunicationResponse,
  CommunicationRequest,
  InvoiceCommunicationRequest,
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
    getInvoiceList: builder.query<InvoiceList, InvoiceRequest>({
      query(arg) {
        const { workspaceId, ...params } = arg;
        return {
          url: `invoiceservice/invoices/${workspaceId}`,
          params: params,
          method: 'GET',
        };
      },
    }),
    getUploadHistory: builder.query<
      UploadHistoryResponse,
      UploadHistoryRequest
    >({
      query(arg) {
        return {
          url: `${getConfigValue('API_ENDPOINT_INTEGRATION')}api/batches/list`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    getCommunicationTemplate: builder.query<
      CommunicationResponse,
      CommunicationRequest
    >({
      query(arg) {
        return {
          url: `invoiceservice/communication/invoices/template`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    invoiceCommunication: builder.mutation<
      {
        success: boolean;
        statusCode: number;
        responseStatus: string;
      },
      InvoiceCommunicationRequest
    >({
      query(arg) {
        return {
          url: `invoiceservice/communication/invoices`,
          method: 'POST',
          body: arg,
        };
      },
    }),
  }),
});

export const {
  useGetInvoiceDetailsBySellerMutation,
  useLazyGetWorkSpaceDetailsByIdQuery,
  useGetAccountDetailsMutation,
  useGetCustomerInvoicesMutation,
  useLazyGetInvoiceListQuery,
  useLazyGetUploadHistoryQuery,
  useLazyGetCommunicationTemplateQuery,
  useInvoiceCommunicationMutation,
} = invoiceApi;
