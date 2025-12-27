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
          url: 'turnover-invoices/graphql',
          operation: 'query',
          params: arg,
          request: {
            turnoverinvoice: {
              id: true,
              turnoverinvoice_lines: {
                id: true,
                invoice_number: true,
              },
            },
          },
        };
      },
    }),
  }),
});

export const { useGetTurnoverInvoicesQuery, useLazyGetTurnoverInvoicesQuery } =
  InvoicesApi;
