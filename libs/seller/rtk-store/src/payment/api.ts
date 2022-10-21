
import {
  CreatePaymentRequest,
  CreatePaymentResponse,
  PaymentLinkRequest,
  PaymentLinkResponse,
} from './model';

import { Api } from '../api';
import { CreatePaymentRequest, CreatePaymentResponse } from './model';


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
  }),
});

export const {
  useCreatePaymentWithOutTokenMutation,
  useLazyGetPaymentLinkQuery,
} = paymentApi;
