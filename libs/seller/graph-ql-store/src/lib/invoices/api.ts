import { TurnoverInvoicesRequest, TurnoverInvoicesResponse } from './model';
import { Api } from '../api/root-api';

export const InvoicesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTurnoverInvoices: builder.query<
      TurnoverInvoicesResponse,
      TurnoverInvoicesRequest
    >({
      query: (arg) => {
        return {
          url: 'turnover-schemes/graphql',
          operation: 'query',
          params: arg,
          request: arg.query,
        };
      },
    }),
  }),
});

export const { useGetTurnoverInvoicesQuery, useLazyGetTurnoverInvoicesQuery } =
  InvoicesApi;
