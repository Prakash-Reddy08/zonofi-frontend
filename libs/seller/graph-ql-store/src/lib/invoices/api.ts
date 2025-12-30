import { TurnoverInvoicesRequest, TurnoverInvoicesResponse } from './model';
import { Api } from '../api/root-api';

export const InvoicesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTurnoverInvoices: builder.query<
      TurnoverInvoicesResponse,
      TurnoverInvoicesRequest
    >({
      query: (arg) => {
        console.log('arg47', arg.query);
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

export const { useGetTurnoverInvoicesQuery, useLazyGetTurnoverInvoicesQuery } =
  InvoicesApi;
