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
} from './model';
import { Api } from '../api';
import _ from 'lodash';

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
      invalidatesTags: ['Payment'],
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
      query(PaymentsRequest: PaymentsRequest) {
        return {
          url: `invoiceservice/payments`,
          method: 'GET',
          params: PaymentsRequest,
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
} = paymentApi;
