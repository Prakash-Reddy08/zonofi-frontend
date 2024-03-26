import { Api } from '../api';
import {
  PrincipalLedgerResponse,
  PrincipalLedgerRequestParams,
  ClaimRequestParams,
  Claim,
  OrderResponse,
  OrderRequest,
  CumulativeCampaignsReq,
  CumulativeCampaignsRes,
  CumulativeProductsRes,
  CumulativeProductsReq,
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
    getCumulativeCampaigns: builder.query<
      CumulativeCampaignsRes,
      CumulativeCampaignsReq
    >({
      query(arg: CumulativeCampaignsReq) {
        return {
          url: `campaigns/cumulative/${arg.workspaceId}`,
          method: 'GET',
          headers: {
            defaultbypass: true,
          },
        };
      },
    }),
    getCumulativeProducts: builder.query<
      CumulativeProductsRes,
      CumulativeProductsReq
    >({
      query(arg: CumulativeProductsReq) {
        return {
          url: `commerce-v2/product/cumulative/${arg.workspaceId}`,
          method: 'GET',
          headers: {
            defaultbypass: true,
          },
        };
      },
    }),
  }),
});

export const {
  useLazyGetPrincipalLedgerBalanceQuery,
  useLazyGetLatestClaimQuery,
  useLazyGetCumulativeCampaignsQuery,
  useLazyGetCumulativeProductsQuery,
} = homeApi;
