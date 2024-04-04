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
  AllProductsRes,
  AllProductsReq,
  CumulativeSchemesRes,
  CumulativeSchemesReq,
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
    getAllProducts: builder.mutation<AllProductsRes, AllProductsReq>({
      query(arg: AllProductsReq) {
        return {
          url: `commerce-v2/allProducts/search/${arg.workspaceId}`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
          // headers: {
          //   defaultbypass: true,
          // },
        };
      },
    }),
    getCumulativeSchemes: builder.mutation<
      CumulativeSchemesRes,
      CumulativeSchemesReq
    >({
      query(arg: CumulativeSchemesReq) {
        return {
          url: `commerce-v2/scheme/cumulative/${arg.workspaceId}`,
          method: 'POST',
          body: arg.body
        };
      },
    }),
  }),
});

export const {
  useLazyGetPrincipalLedgerBalanceQuery,
  useLazyGetLatestClaimQuery,
  useLazyGetCumulativeCampaignsQuery,
  useGetAllProductsMutation,
  useGetCumulativeSchemesMutation,
} = homeApi;
