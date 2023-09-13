import { Api } from '../api/root-api';
import {
  PrincipalLedgerResponse,
  PrincipalLedgerRequestParams,
  ClaimRequestParams,
  Claim,
  OrderResponse,
  OrderRequest,
  CumulativeOrderResponse,
  CumulativeOrderRequest,
  CumulativeReturnResponse,
} from './model';

export const homeApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getPrincipalLedgerBalance: builder.query<
      PrincipalLedgerResponse,
      { workspaceId: string; params: PrincipalLedgerRequestParams }
    >({
      query(arg) {
        return {
          url: `ledgers/balance/${arg.workspaceId}`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    getLatestClaim: builder.query<Claim, ClaimRequestParams>({
      query(params: ClaimRequestParams) {
        return {
          url: `ledger/claims/view/latest`,
          method: 'GET',
          params: params,
        };
      },
      transformResponse: (responseData: Claim[]) => {
        return responseData[0];
      },
    }),
    getLatestOrder: builder.query<OrderResponse, OrderRequest>({
      query(params: OrderRequest) {
        const { workspaceId, ...otherParams } = params;
        return {
          url: `commerce-v2/orders/view/latest/${otherParams.sellerWorkspaceId}`,
          method: 'GET',
          params: otherParams,
        };
      },
      transformResponse: (responseData: OrderResponse[]) => {
        return responseData[0];
      },
    }),
    getCumulativeOrders: builder.mutation<
      CumulativeOrderResponse,
      CumulativeOrderRequest
    >({
      query(arg) {
        return {
          url: `commerce-v2/orders/cumulative/${arg.principalWorkspaceId}/customerWorkspaceId?=${arg.customerWorkspaceId}`,
          method: 'POST',
          body: arg.body,
        };
      },
    }),
    getCumulativeReturns: builder.mutation<
      CumulativeReturnResponse,
      CumulativeOrderRequest
    >({
      query(arg) {
        return {
          url: `claims/return-orders/cumulative/${arg.principalWorkspaceId}/customerWorkspaceId?=${arg.customerWorkspaceId}`,
          method: 'POST',
          body: arg.body,
        };
      },
    }),
  }),
});

export const {
  useLazyGetPrincipalLedgerBalanceQuery,
  useLazyGetLatestClaimQuery,
  useLazyGetLatestOrderQuery,
  useGetCumulativeOrdersMutation,
  useGetCumulativeReturnsMutation,
} = homeApi;
