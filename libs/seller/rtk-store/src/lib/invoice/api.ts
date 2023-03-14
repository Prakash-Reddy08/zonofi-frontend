import { Api } from '../../lib';
import {
  workspaceDetails,
  AccountDetailsRequest,
  AccountDetailsResponse,
  CustomerInvoicesRequest,
  CustomerInvoicesResponse,
  InvoiceBysellerRequest,
  ListInvoices,
  UploadCustomerCSVFileRequest,
  CommunicationTemplateDataResponse,
  CommunicationTemplateDataRequest,
  TriggerShareEventRequest
} from './model';
import {addAccountDetails, getOutstandingCustomerList} from '../customers/slice'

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
        const {inviteId} = AccountDetailsRequest
        INVITE_ID = inviteId
        return {
          url: `invoiceservice/party/vaccount`,
          method: 'GET',
          params: AccountDetailsRequest,
        };
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            addAccountDetails({ accountDetails: data, id: INVITE_ID })
          );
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
          dispatch(getOutstandingCustomerList(data))
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    uploadCustomerCSVFile: builder.mutation<
      CustomerInvoicesResponse,
      UploadCustomerCSVFileRequest
    >({
      query(payload: UploadCustomerCSVFileRequest){
        const { uploadType, ...params } = payload;
        return {
          url: `upload/${uploadType}`,
          method: 'POST',
          headers: {
            workspaceId: params.workspaceId,
            module: 'integration',
          },
          body: params
        };
      },
    }),
  getCommunicationTemplateData: builder.query<
    CommunicationTemplateDataResponse,
    CommunicationTemplateDataRequest
  >({
    query(params: CommunicationTemplateDataRequest) {
      return {
        url: `invoiceservice/communication/invoices/template`,
        method: 'GET',
        params: params,
      };
    },
  }),
  triggerShareEvent:  builder.mutation<
    string,
    TriggerShareEventRequest
  >({
    query(params: TriggerShareEventRequest) {
      return {
        url: `invoiceservice/communication/invoices`,
        method: 'POST',
        body: params,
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
  useUploadCustomerCSVFileMutation,
  useGetCommunicationTemplateDataQuery,
  useLazyGetCommunicationTemplateDataQuery,
  useTriggerShareEventMutation,
} = invoiceApi;
