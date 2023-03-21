import {
  CreatePaymentRequest,
  CreatePaymentResponse,
  PaymentLinkResponse,
  PaymentsRequest,
  PaymentsResponse,
  RecordPaymentRequest,
  RecordPaymentResponse,
  GetPaymentResponse,
  OfflinePaymentDetails,
  PaymentDetailsResponse,
  PaymentDetailsRequest,
  PaymentIdRequest,
  PaymentSummaryDetailsRequest,
  PaymentSummaryDetailsResponse,
  CustomerSearchRecordsResponse,
  CustomerSearchRecordsRequest,
  Settlements,
  SettlementRequest,
  ReceivedPaymentsReponse,
  ReceivedPaymentsRequest,
  PaymentTransaction,
  RecivedPayment,
  UpdatePaymentResponse,
  UpdatePaymentRequest,
  PaymentModeGraphResponse,
  GraphRequest,
  CustomerTransactionsGraphData,
  CustomerTransactionsGraphResponse,
} from './model';
import { Api, updateReceivedPaymentsData, UploadResponse } from '../../lib';
import _ from 'lodash';
import { getConfigValue } from '@zonofi/shared';

export const paymentApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createPaymentWithOutToken: builder.mutation<
      CreatePaymentResponse,
      { CreatePaymentRequest: CreatePaymentRequest; env?: string }
    >({
      query: (arg) => {
        const { CreatePaymentRequest, env } = arg;
        return {
          url: 'invoiceservice/payments/paymentrequest',
          body: CreatePaymentRequest,
          params: { env },
          method: 'POST',
        };
      },
    }),
    getPayment: builder.query<GetPaymentResponse, string>({
      query: (id) => ({
        url: `invoiceservice/payments/paymentrequest`,
        method: 'GET',
        params: { paymentRequestId: id },
      }),
    }),
    getOfflinePaymentDetails: builder.query<OfflinePaymentDetails, string>({
      query: (id) => ({
        url: `invoiceservice/payments/find`,
        method: 'GET',
        params: { paymentId: id },
      }),
    }),
    getPaymentLink: builder.query<
      PaymentLinkResponse,
      { inviteId: string; workspaceId: string }
    >({
      query(args) {
        const { inviteId, workspaceId } = args;

        return {
          url: `invoiceservice/party/shortlink/${workspaceId}`,
          method: 'GET',
          params: { inviteId },
        };
      },
    }),
    getCustomerPayments: builder.mutation<PaymentsResponse, PaymentsRequest>({
      query(params: PaymentsRequest) {
        return {
          url: `invoiceservice/payments`,
          method: 'GET',
          params: params,
        };
      },
    }),
    getPaymentDetails: builder.query<
      PaymentDetailsResponse,
      PaymentDetailsRequest
    >({
      query(PaymentDetailsRequest: PaymentDetailsRequest) {
        return {
          url: `invoiceservice/payments/aggregated`,
          method: 'GET',
          params: PaymentDetailsRequest,
        };
      },
    }),

    getIndividualPayments: builder.query<
      OfflinePaymentDetails,
      PaymentIdRequest
    >({
      query(PaymentIdRequest: PaymentIdRequest) {
        return {
          url: `invoiceservice/payments/find`,
          method: 'GET',
          params: PaymentIdRequest,
        };
      },
    }),
    recordPayment: builder.mutation<
      RecordPaymentResponse,
      RecordPaymentRequest
    >({
      query: (RecordPaymentRequest) => {
        return {
          url: 'invoiceservice/payments',
          body: RecordPaymentRequest,
          method: 'POST',
        };
      },
    }),
    paymentSummaryDetails: builder.query<
      PaymentSummaryDetailsResponse,
      PaymentSummaryDetailsRequest
    >({
      query(PaymentSummaryDetailsRequest) {
        return {
          url: `invoiceservice/reports/payments/summary`,
          method: 'GET',
          params: PaymentSummaryDetailsRequest,
        };
      },
    }),
    getCustomerSearchRecords: builder.query<
      CustomerSearchRecordsResponse,
      CustomerSearchRecordsRequest
    >({
      query(params: CustomerSearchRecordsRequest) {
        const { workspaceId, ...updatedParams } = params;
        const { searchKey, ...sepratedParams } = updatedParams;

        return !_.isUndefined(params.searchKey)
          ? {
              url: `customers/${workspaceId}`,
              method: 'GET',
              params: updatedParams,
            }
          : {
              url: `customers/${workspaceId}`,
              method: 'GET',
              params: sepratedParams,
            };
      },
    }),
    getPaymentSettlements: builder.query<Settlements, SettlementRequest>({
      query(arg) {
        return {
          url: `invoiceservice/payments/settlements`,
          params: arg,
          method: 'GET',
        };
      },
    }),
    getReceivedPayments: builder.query<
      ReceivedPaymentsReponse,
      ReceivedPaymentsRequest
    >({
      query(arg) {
        return {
          url: 'invoiceservice/payments/received',
          params: arg,
          method: 'GET',
        };
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(updateReceivedPaymentsData(data));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    submitReceivedPayments: builder.mutation<any, any>({
      query(arg) {
        return {
          url: 'invoiceservice/payments/received',
          params: arg,
          method: 'POST',
        };
      },
    }),
    getRecievedPaymentDetails: builder.query<
      RecivedPayment,
      { paymentReceivedId: string }
    >({
      query(arg) {
        {
          return {
            url: 'invoiceservice/payments/received/details',
            params: arg,
            method: 'GET',
          };
        }
      },
    }),
    cancelPayment: builder.mutation<
      PaymentTransaction,
      {
        paymentTransactionId: string;
        inviteId: string;
      }
    >({
      query(arg) {
        return {
          url: 'invoiceservice/payments/cancel',
          params: arg,
          method: 'POST',
        };
      },
    }),
    downloadPayments: builder.query<any, PaymentsRequest>({
      query(params) {
        const queryParams = Object.keys(params)
          .map((key) => {
            const qString: string[] = [];
            //@ts-ignore
            if (Array.isArray(params[key])) {
              //@ts-ignore
              for (let index = 0; index < params[key].length; index++) {
                //@ts-ignore
                const value = params[key][index];
                qString.push(
                  `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
                );
              }
              return qString.join('&');
            }
            return `${encodeURIComponent(key)}=${encodeURIComponent(
              //@ts-ignore
              params[key]
            )}`;
          })
          .join('&');
        return {
          url: `invoiceservice/payments/download?${queryParams}`,
          method: 'GET',
          responseHandler: (response) => {
            return response.arrayBuffer();
          },
        };
      },
    }),
    downloadPaymentDetails: builder.query<any, string>({
      query(arg) {
        return {
          url: `invoiceservice/payments/download-payment-details?paymentId=${arg}`,
          method: 'GET',
          responseHandler(response) {
            return response.arrayBuffer();
          },
        };
      },
    }),
    uploadPayments: builder.mutation<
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
                )}upload/payments`,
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
                )}upload/payments`,
                method: 'POST',
              };
            }
          });
        }
        return {
          url: `${getConfigValue('API_ENDPOINT_INTEGRATION')}upload/payments`,
          method: 'POST',
        };
      },
    }),
    getBatchLogs: builder.query<
      any,
      {
        batchId: string;
        pageNo?: number;
      }
    >({
      query(arg) {
        return {
          url: `${getConfigValue('API_ENDPOINT_INTEGRATION')}api/batches/logs`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    updatePayment: builder.mutation<
      UpdatePaymentResponse,
      UpdatePaymentRequest
    >({
      query(arg) {
        return {
          url: 'invoiceservice/payments/edit',
          method: 'PUT',
          body: arg,
        };
      },
    }),
    getPaymentModeGraphData: builder.query<
      PaymentModeGraphResponse,
      GraphRequest
    >({
      query(params) {
        return {
          url: `https://integration.zonoapp.com/stage/api/reports/get-daily-transanctions-by-paymentmode`,
          method: 'GET',
          params: params,
        };
      },
    }),
    getCustomerTransactionsGraphData: builder.query<
      CustomerTransactionsGraphResponse,
      GraphRequest
    >({
      query(params) {
        return {
          url: `https://integration.zonoapp.com/stage/api/reports/get-daily-transanctions-by-customer`,
          method: 'GET',
          params: params,
        };
      },
    }),
  }),
});

export const {
  useCreatePaymentWithOutTokenMutation,
  useLazyGetPaymentLinkQuery,
  useGetPaymentLinkQuery,
  useGetCustomerPaymentsMutation,
  useRecordPaymentMutation,
  useLazyGetPaymentQuery,
  useLazyGetOfflinePaymentDetailsQuery,
  useLazyGetPaymentDetailsQuery,
  useLazyGetIndividualPaymentsQuery,
  useLazyPaymentSummaryDetailsQuery,
  useGetCustomerSearchRecordsQuery,
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetPaymentSettlementsQuery,
  useLazyGetReceivedPaymentsQuery,
  useLazyGetRecievedPaymentDetailsQuery,
  useCancelPaymentMutation,
  useLazyDownloadPaymentsQuery,
  useLazyDownloadPaymentDetailsQuery,
  useUploadPaymentsMutation,
  useLazyGetBatchLogsQuery,
  useUpdatePaymentMutation,
  useSubmitReceivedPaymentsMutation,
  useLazyGetPaymentModeGraphDataQuery,
  useGetPaymentModeGraphDataQuery,
  useLazyGetCustomerTransactionsGraphDataQuery,
  useGetCustomerTransactionsGraphDataQuery,
} = paymentApi;
