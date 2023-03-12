import {
    CustomerListResponse, 
    CustomerListRequest,
    CustomerSearchListRequest,
    CustomerPartyAccountResponse,
    CustomerPartyAccountRequest,
    CustomerPartyAccountBook,
    CreateCustomerReminderResponse,
    CreateCustomerReminderRequest,
    SendSMSToCustomersResponse,
    SendSMSToCustomersRequest,
    RemoveCustomerReminderResponse,
    RemoveCustomerReminderRequest,
    RemindersResponse,
    RemindersRequest,
    CustomerSMSTemplateResponse,
    CustomerSMSTemplateRequest,
    AccountDetailsRes, 
    InvoicesTableListResponse,
    InvoicesTableListRequest,
    UpdateMobileNumberResponse,
    UpdateMobileNumberRequest,
    CustomerByIdResponse,
    CustomerByIdRequest,
    DownloadLedgerRequest,
    MessageHistoryRequest,
    MessageHistoryResponse,
} from './model'
import { Api, dispatch } from '../../lib';
import _ from 'lodash';
import {
  addCustomerList, 
  getSearchedList, 
  updatePatyAccountBook,
  updateInviteId,
  addRemindersData,
  addAccountDetails,
  updateInvoices,
  updateVisits,
  updateMessageHistory,
} from './slice'
let INVITE_ID: string;
let USER_ID: string;
export const customersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerList: builder.query<
      CustomerListResponse,
      CustomerListRequest
    >({
      query(params: CustomerListRequest) {
        const { workspaceId, ...paramObject } = params;
        return {
          url: `customers/${workspaceId}`,
          method: 'GET',
          params: paramObject,
        }
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(addCustomerList(data))
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },  
    }),
    getCustomerListSearch: builder.query<
      CustomerListResponse,
      CustomerSearchListRequest
    >({
      query(params: CustomerSearchListRequest) {
        const {workspaceId, ...paramObject } = params;
        return {
            url: `customers/${workspaceId}`,
            method: 'GET',
            params: paramObject,
        }
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(getSearchedList(data))
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    getCustomerPartyAccount:  builder.query<
    CustomerPartyAccountResponse,
    CustomerPartyAccountRequest
    >({
      query(params: CustomerPartyAccountRequest) {
        const {inviteId} = params
        INVITE_ID = inviteId
        dispatch(updateInviteId(inviteId));
        return {
            url: `invoiceservice/partyAccountBook/balanceBySeller`,
            method: 'GET',
            params: params,
        }
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const customer = _.first(data?.customers);
          const patyAccount: CustomerPartyAccountBook = {
            openingBalance: customer?.openingBalance,
            outStandingBalance: customer?.outStandingBalance,
            //@ts-ignore
            overdueAmount: customer?.overdueAmount,
            totalCredit: customer?.totalCredit,
            totalDebit: customer?.totalDebit,
            //@ts-ignore
            lastPayment: customer?.lastPayment,
            //@ts-ignore
            dueInvoice: customer?.dueInvoice,
          };
          dispatch(
            updatePatyAccountBook({ partyAccountBook: patyAccount, id: INVITE_ID })
          );
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    createCustomerReminder: builder.mutation<
    CreateCustomerReminderResponse,
    CreateCustomerReminderRequest
  >({
    query(params: CreateCustomerReminderRequest){
      return {
          url: `communication/reminder`,
          method: 'POST',
          body: params,
      }
    },
  }),
  sendSMSToCustomers: builder.mutation<
    SendSMSToCustomersResponse,
    SendSMSToCustomersRequest
  >({
    query(params: SendSMSToCustomersRequest){
      return {
          url: `invoiceservice/communication/invites`,
          method: 'POST',
          body: params,
      }
    },
    }),
  removeCustomerReminder: builder.query<
    RemoveCustomerReminderResponse,
    RemoveCustomerReminderRequest
    >({
      query(params: RemoveCustomerReminderRequest) {
        return {
          url: `communication/reminder/delete`,
          method: 'GET',
          params: params,
        }
      },
    }),
  getReminders: builder.query<
    RemindersResponse,
    RemindersRequest
    >({
      query(params: RemindersRequest) {
        return {
          url: `communication/reminder`,
          method: 'GET',
          params: params,
        }
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          //@ts-ignore
          dispatch(addRemindersData(data?.reminderRecords));
        } catch (err) {
          dispatch(addRemindersData([]));
          console.log(err, 'dispatchErr');
        }
      },
    }),
  getCustomerSMSTemplate: builder.query<
    CustomerSMSTemplateResponse,
    CustomerSMSTemplateRequest
    >({
      query(params: CustomerSMSTemplateRequest) {
        return {
          url: `invoiceservice/communication/invites/template`,
          method: 'GET',
          params: params,
        }
      },
    }),
  getAccountDetails: builder.query<
    AccountDetailsRes, 
    {inviteId: string;}
    >({
      query(params) {
        const {inviteId} = params
        INVITE_ID = inviteId
        return {
        url: `invoiceservice/party/vaccount`,
        method: 'GET',
        params: params,
        }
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
  getInvoicesTableList: builder.query<
    InvoicesTableListResponse,
    InvoicesTableListRequest
    >({
      query(params: InvoicesTableListRequest) {
        const {workspaceId, ...paramObject } = params
        INVITE_ID = paramObject.inviteId
        return {
          url: `invoiceservice/invoices/${workspaceId}`,
          method: 'GET',
          params: paramObject,
        }
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            updateInvoices({
              invoicesListResponse: data,
              id: INVITE_ID,
            })
          );
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
  updateMobileNumber:  builder.mutation<
    UpdateMobileNumberResponse,
    UpdateMobileNumberRequest
    >({
      query(params: UpdateMobileNumberRequest) {
        const {inviteId, ...bodyObject} = params
        return {
          url: `customers/edit/${inviteId}`,
          method: 'PUT',
          body: bodyObject,
        }
      },
    }),
  getCustomerById: builder.query<
      CustomerByIdResponse,
      CustomerByIdRequest
    >({
      query(params: CustomerByIdRequest) {
        const { workspaceId, ...paramObject } = params;
        return {
          url: `customers/${workspaceId}`,
          method: 'GET',
          params: paramObject,
        }
      },
    }),
  downloadLedger: builder.query<
    any,
    DownloadLedgerRequest
  >({
    query(params: DownloadLedgerRequest) {
      return {
        url: `invoiceservice/partyaccountbook/list/download`,
        method: 'GET',
        params: params,
        body: { responseType: 'arraybuffer' },
      };
     },
   }),
  getCheckinDetails: builder.query<
    any,
    {userId: string;}
  >({
   query(params) {
    const {userId} = params
    USER_ID = userId
     return {
       url: `visit`,
       method: 'GET',
       params: params,
     };
    },
    async onQueryStarted(id, { dispatch, queryFulfilled }) {
      try {
        const { data } = await queryFulfilled;
        dispatch(updateVisits({ visitResponse: data, id: USER_ID }));
      } catch (err) {
        console.log(err, 'dispatchErr');
      }
    },
   }),
   getMessageHistory: builder.query<
    MessageHistoryResponse,
    MessageHistoryRequest
  >({
    query(params: MessageHistoryRequest) {
      const {inviteId} = params
      INVITE_ID = inviteId
      return {
        url: `reports/sms/summary`,
        method: 'GET',
        params: params,
        headers: {
          module: 'integration',
        },
      };
    },
    async onQueryStarted(id, { dispatch, queryFulfilled }) {
      try {
        const { data } = await queryFulfilled;
        dispatch(updateMessageHistory({ messageHistory: data, id: INVITE_ID }));
      } catch (err) {
        console.log(err, 'dispatchErr');
      }
     },
    }), 
  }),
});

export const {
  useGetCustomerListQuery,
  useLazyGetCustomerListQuery,
  useGetCustomerListSearchQuery,
  useLazyGetCustomerListSearchQuery,
  useGetCustomerPartyAccountQuery,
  useLazyGetCustomerPartyAccountQuery,
  useCreateCustomerReminderMutation,
  useSendSMSToCustomersMutation,
  useLazyRemoveCustomerReminderQuery,
  useGetRemindersQuery,
  useLazyGetRemindersQuery,
  useGetCustomerSMSTemplateQuery,
  useLazyGetCustomerSMSTemplateQuery,
  useGetAccountDetailsQuery,
  useLazyGetAccountDetailsQuery,
  useGetInvoicesTableListQuery,
  useLazyGetInvoicesTableListQuery,
  useUpdateMobileNumberMutation,
  useGetCustomerByIdQuery,
  useLazyGetCustomerByIdQuery,
  useDownloadLedgerQuery,
  useLazyDownloadLedgerQuery,
  useGetCheckinDetailsQuery,
  useLazyGetCheckinDetailsQuery,
  useGetMessageHistoryQuery,
  useLazyGetMessageHistoryQuery,
} = customersApi;