import {
  TurnoverInvoicesRequest,
  TurnoverInvoicesResponse,
  TurnoverInvoicesDetailsResponse,
  TurnoverInvoicesDetailsRequest,
} from './model';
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
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: arg.query,
        };
      },
    }),

    getTurnoverInvoicesDetails: builder.query<
      TurnoverInvoicesDetailsResponse,
      TurnoverInvoicesDetailsRequest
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

export const {
  useGetTurnoverInvoicesQuery,
  useLazyGetTurnoverInvoicesQuery,
  useGetTurnoverInvoicesDetailsQuery,
  useLazyGetTurnoverInvoicesDetailsQuery,
} = InvoicesApi;
