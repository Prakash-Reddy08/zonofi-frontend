import { sellerApi } from '../api';
import {
  CreatePaymentRequest,
  CreatePaymentResponse,
  GetPaymentResponse,
} from './model';

export const paymentApi = sellerApi.injectEndpoints({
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
        url: `invoiceservice/guest/payments/paymentrequest`,
        method: 'GET',
        params: { paymentRequestId: id },
      }),
      providesTags: ['Payment'],
    }),
  }),
});

export const { useCreatePaymentWithOutTokenMutation, useLazyGetPaymentQuery } =
  paymentApi;
