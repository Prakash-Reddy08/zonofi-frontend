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
  Invoice,
  InvoiceUpdateRequest,
  UploadResponse,
  UploadCustomerCSVFileRequest,
  InvoiceIds,
  InvoiceIdsRequest,
  InvoiceFilter,
  FilteredInvoices,
  InvoiceAgingGraphDataResponse,
  GraphDataRequest,
  InvoiceReportsGraphDataResponse,
} from './model';
import {
  addAccountDetails,
  getOutstandingCustomerList,
} from '../customers/slice';

let INVITE_ID: string;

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
        const { inviteId } = AccountDetailsRequest;
        INVITE_ID = inviteId;
        return {
          url: `invoiceservice/party/vaccount`,
          method: 'GET',
          params: AccountDetailsRequest,
        };
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(addAccountDetails({ accountDetails: data, id: INVITE_ID }));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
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
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(getOutstandingCustomerList(data));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    uploadCustomerCSVFile: builder.mutation<
      CustomerInvoicesResponse,
      UploadCustomerCSVFileRequest
    >({
      query(payload: UploadCustomerCSVFileRequest) {
        const { uploadType, ...params } = payload;
        return {
          url: `upload/${uploadType}`,
          method: 'POST',
          headers: {
            workspaceId: params.workspaceId,
            module: 'integration',
          },
          body: params,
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
    triggerShareEvent: builder.mutation<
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
    getInvoiceDetails: builder.query<Invoice, string>({
      query(arg) {
        return {
          url: `invoiceservice/invoice/${arg}?includePayment=true`,
          method: 'GET',
        };
      },
    }),
    updateInvoice: builder.mutation<Invoice, InvoiceUpdateRequest>({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `invoiceservice/invoice/${workspaceId}`,
          method: 'POST',
          body: body,
        };
      },
    }),
    uploadInvoices: builder.mutation<
      UploadResponse,
      { files: any[]; workspaceId: string }
    >({
      //@ts-ignore
      query(arg) {
        console.log(arg, 'fileUploadResult.output');
        //@ts-ignore
        if (!_.isEmpty(arg.files)) {
          arg.files.forEach(async (file) => {
            if (file.data) {
              return {
                url: `${getConfigValue(
                  'API_ENDPOINT_INTEGRATION'
                )}upload/invoices`,
                method: 'POST',
                body: {
                  workspaceId: arg.workspaceId,
                  records: file.data,
                  fileName: file.name,
                },
              };
            } else {
              return {
                url: `${getConfigValue(
                  'API_ENDPOINT_INTEGRATION'
                )}upload/invoices`,
                method: 'POST',
              };
            }
          });
        }
        return {
          url: `${getConfigValue('API_ENDPOINT_INTEGRATION')}upload/invoices`,
          method: 'POST',
        };
      },
    }),
    getAllIds: builder.mutation<InvoiceIds, InvoiceIdsRequest>({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `invoiceservice/reports/invoices/allIds/${workspaceId}`,
          body: body,
          method: 'POST',
        };
      },
    }),
    filterInvoices: builder.mutation<FilteredInvoices, InvoiceFilter>({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `invoiceservice/reports/invoices/${workspaceId}`,
          body: body,
          method: 'POST',
        };
      },
    }),
    downloadInvoiceDetails: builder.query<any, string>({
      query(arg) {
        return {
          url: `invoiceservice/invoice/download-invoice-details?invoiceId=${arg}`,
          method: 'GET',
          responseHandler(response) {
            return response.arrayBuffer();
          },
        };
      },
    }),
    getInvoiceAgingGraphData: builder.query<
      InvoiceAgingGraphDataResponse,
      GraphDataRequest
    >({
      query(params) {
        return {
          url: `https://integration.zonoapp.com/stage/api/reports/get-invoice-aging-report`,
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
          url: `https://integration.zonoapp.com/stage/api/reports/get-daily-invoice-reports`,
          method: 'GET',
          params: params,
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
  useLazyGetInvoiceDetailsQuery,
  useUpdateInvoiceMutation,
  useUploadInvoicesMutation,
  useUploadCustomerCSVFileMutation,
  useTriggerShareEventMutation,
  useGetAllIdsMutation,
  useFilterInvoicesMutation,
  useLazyDownloadInvoiceDetailsQuery,
  useGetInvoiceAgingGraphDataQuery,
  useLazyGetInvoiceAgingGraphDataQuery,
  useLazyGetInvoiceDailyReportsGraphDataQuery,
  useGetInvoiceDailyReportsGraphDataQuery,
} = invoiceApi;
