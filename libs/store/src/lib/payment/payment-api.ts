import { CreatePaymentResponseWeb,  } from '.';
import { zonoApi } from '../api';
import {
  CreatePaymentRequest,
  CreatePaymentResponse,
  GetPaymentResponse,
  PaymentHistory,
} from './payment-model';

export const paymentApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    createPayment: builder.mutation<
      CreatePaymentResponse,
      CreatePaymentRequest
    >({
      query: (CreatePaymentRequest) => {
        return {
          url: 'invoiceservice/payments/paymentrequest/token',
          body: CreatePaymentRequest,
          method: 'POST',
        };
      },
      invalidatesTags: ['Payment'],
    }),
    createPaymentWithOutToken: builder.mutation<
      CreatePaymentResponseWeb,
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
      providesTags: ['Payment'],
    }),
    getPaymentHistory: builder.query<PaymentHistory, string>({
      query: (id) => ({
        url: `invoiceservice/payments`,
        method: 'GET',
        params: { sellerWorkspaceId: id },
      }),
      providesTags: ['PaymentHistory'],
    }),
    downloadReceipt: builder.query<File, string>({
      query: (id) => ({
        url: `invoiceservice/payments/download-receipt`,
        method: 'GET',
        params: {paymentId: id}
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreatePaymentMutation,
  useLazyGetPaymentQuery,
  useCreatePaymentWithOutTokenMutation,
  useGetPaymentHistoryQuery,
  useLazyGetPaymentHistoryQuery,
  useLazyDownloadReceiptQuery,
} = paymentApi;
