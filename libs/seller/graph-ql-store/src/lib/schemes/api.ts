import { TurnoverSchemesRequest, TurnoverSchemesResponse } from './model';
import { Api } from '../api/root-api';

export const schemesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTurnoverSchemes: builder.query<
      TurnoverSchemesResponse,
      TurnoverSchemesRequest
    >({
      query: (arg) => {
        return {
          url: 'turnover-schemes/graphql',
          operation: 'query',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: arg.query,
        };
      },
    }),
  }),
});

export const { useGetTurnoverSchemesQuery, useLazyGetTurnoverSchemesQuery } =
  schemesApi;
