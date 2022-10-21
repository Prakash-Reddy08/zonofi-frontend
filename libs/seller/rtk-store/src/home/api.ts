import { sellerApi } from '../api';
import {
  PrincipalLedgerResponse,
  PrincipalLedgerRequestParams,
  ClaimRequestParams,
  Claim,
  Order,
  OrderRequest,
} from './model';

export const homeApi = sellerApi.injectEndpoints({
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
    getLatestOrder: builder.query<Order, OrderRequest>({
      query(params: OrderRequest) {
        return {
          url: `commerce/orders/view/latest`,
          method: 'GET',
          params: params,
        };
      },
      transformResponse: (responseData: Order[]) => {
        return responseData[0];
      },
    }),
  }),
});

export const {
  useGetPrincipalLedgerBalanceQuery,
  useGetLatestClaimQuery,
  useGetLatestOrderQuery,
} = homeApi;
