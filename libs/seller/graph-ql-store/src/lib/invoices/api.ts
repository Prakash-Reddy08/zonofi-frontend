import {
  TurnoverInvoicesRequest,
  TurnoverInvoicesResponse,
  TurnoverInvoicesDetailsResponse,
  TurnoverInvoicesDetailsRequest,
  UpdateTurnoverInvoiceResponse,
  UpdateTurnoverInvoiceRequest,
} from './model';
import { Api } from '../api/root-api';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { getToken, store } from '@zonofi/seller-rtk-store';

const HASURA_GRAPHQL_ENDPOINT = getConfigValue('HASURA_API_ENDPOINT');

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

    updateTurnoverInvoice: builder.mutation<
      UpdateTurnoverInvoiceResponse,
      UpdateTurnoverInvoiceRequest
    >({
      query: (arg) => {
        return {
          url: 'turnover-schemes/graphql',
          operation: 'mutation',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: arg.query,
        };
      },
    }),

    getTurnoverInvoiceColumns: builder.query<
      {
        __type: {
          enumValues: Array<{ name: string; description: string | null }>;
        } | null;
      },
      { sellerWorkspaceId: string }
    >({
      queryFn: async (arg) => {
        try {
          const introspectionQuery = `
            query GetTurnoverInvoiceColumns {
              __type(name: "turnoverinvoice_select_column") {
                enumValues {
                  name
                  description
                }
              }
            }
          `;

          const token = getToken(store.getState());
          const url = `${HASURA_GRAPHQL_ENDPOINT}?sellerWorkspaceId=${arg.sellerWorkspaceId}`;

          const response = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify({ query: introspectionQuery }),
          });

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();
          return { data: data.data };
        } catch (error: any) {
          return { error: { status: 'CUSTOM_ERROR', error: error.message } };
        }
      },
    }),
  }),
});

export const {
  useGetTurnoverInvoicesQuery,
  useLazyGetTurnoverInvoicesQuery,
  useGetTurnoverInvoicesDetailsQuery,
  useLazyGetTurnoverInvoicesDetailsQuery,
  useUpdateTurnoverInvoiceMutation,
  useGetTurnoverInvoiceColumnsQuery,
  useLazyGetTurnoverInvoiceColumnsQuery,
} = InvoicesApi;
