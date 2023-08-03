import {
  Api,
} from '../../lib';
import _ from 'lodash';
import {
  FetchReturnOrdersResponse,
  GetReturnsRequest,
  FetchReturnOrderDetailsResponse,
  GetReturnOrderRequest,
  BatchSearchRequest,
  BatchSearchResponse,
  CreateReturnRequest,
  ReturnOrder,
  SubmitReturnRequest,
} from './model'

export const returnsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getReturns: builder.mutation<
      FetchReturnOrdersResponse,
      { body: GetReturnsRequest, workSpaceId: string }
    >({
      query: (args) => ({
        url: `claims/return-orders/list/${args.workSpaceId}`,
        method: 'POST',
        body: args.body
      })
    }),
    getReturnDetails: builder.mutation<
      FetchReturnOrderDetailsResponse,
      { body: GetReturnOrderRequest, workSpaceId: string }
    >({
      query: (args) => ({
        url: `claims/return-orders/details/${args.workSpaceId}`,
        method: 'POST',
        body: args.body
      })
    }),
    batchSearch: builder.mutation<BatchSearchResponse[], BatchSearchRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/batch/${sellerWorkspace}/search/`,
          body: body,
          method: 'POST',
        };
      },
    }),
    createReturn: builder.mutation<ReturnOrder, CreateReturnRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/return-orders/${sellerWorkspace}`,
          body: body,
          method: 'POST',
        };
      },
    }),
    submitReturnByCustomer: builder.mutation<ReturnOrder, SubmitReturnRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/return-orders/update/bycustomer/${sellerWorkspace}`,
          body: body,
          method: 'POST',
        };
      },
    }),

  })
})

export const {
  useBatchSearchMutation,
  useCreateReturnMutation,
  useGetReturnsMutation,
  useGetReturnDetailsMutation,
  useSubmitReturnByCustomerMutation,
} = returnsApi;
