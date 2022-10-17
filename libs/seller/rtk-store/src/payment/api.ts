import { sellerApi } from '../api';
import { CreatePaymentRequest, CreatePaymentResponse } from './model';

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
  }),
});

export const { useCreatePaymentWithOutTokenMutation } = paymentApi;
