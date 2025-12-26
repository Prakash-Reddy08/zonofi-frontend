import {
  BaseQueryFn,
  createApi,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import type { Client } from '../graphql-generated';
import { createClient as createGenqlClient } from '../graphql-generated';

export const HASURA_GRAPHQL_ENDPOINT = getConfigValue('HASURA_API_ENDPOINT');

export const HASURA_ADMIN_SECRET = getConfigValue('HASURA_ADMIN_SECRET_KEY');

export const REDUCER_PATH_ZONO_SELLER_GRAPHQL_API = 'zonoSellerGraphqlApi';

import { getToken, store, RootState } from '@zonofi/seller-rtk-store';

type GenqlClientOptions = Parameters<typeof createGenqlClient>[0];

export type GenqlBaseQueryArgs =
  | {
      operation: 'query';
      request: Parameters<Client['query']>[0];
      clientOptions?: Omit<NonNullable<GenqlClientOptions>, 'url' | 'headers'>;
      headers?: HeadersInit;
    }
  | {
      operation: 'mutation';
      request: Parameters<Client['mutation']>[0];
      clientOptions?: Omit<NonNullable<GenqlClientOptions>, 'url' | 'headers'>;
      headers?: HeadersInit;
    };

let _client: Client | null = null;

function getClient(): Client {
  if (_client) return _client;

  _client = createGenqlClient({
    url: HASURA_GRAPHQL_ENDPOINT,
    headers: async () => {
      const headers: Record<string, string> = {};
      // Genql's fetcher already sets Content-Type: application/json
      if (HASURA_ADMIN_SECRET) {
        headers['x-hasura-admin-secret'] = HASURA_ADMIN_SECRET;
      }
      return headers;
    },
  });

  return _client;
}

export const genqlBaseQuery: BaseQueryFn<
  GenqlBaseQueryArgs,
  unknown,
  FetchBaseQueryError
> = async (args) => {
  try {
    const client = getClient();
    const accessToken = getToken(store.getState() as RootState);
    // If a caller wants to override headers/options for a specific request,
    // we create a one-off client. (Keeps the default path fast.)
    const shouldCreateEphemeralClient =
      Boolean(args.headers) || Boolean(args.clientOptions);
    const execClient = shouldCreateEphemeralClient
      ? createGenqlClient({
          url: HASURA_GRAPHQL_ENDPOINT,
          ...args.clientOptions,
          headers: async () => {
            const base: Record<string, string> = {};
            base['Content-Type'] = 'application/json';
            if (accessToken) {
              base['Authorization'] = `Bearer ${accessToken}`;
            }

            const extra = args.headers || {};
            // Normalize HeadersInit into a plain object (best-effort).
            if (extra instanceof Headers) {
              extra.forEach((v, k) => (base[k] = v));
              return base;
            }
            if (Array.isArray(extra)) {
              extra.forEach(([k, v]) => (base[k] = v));
              return base;
            }
            return { ...base, ...(extra as Record<string, string>) };
          },
        })
      : client;

    const data =
      args.operation === 'mutation'
        ? await execClient.mutation(args.request as any)
        : await execClient.query(args.request as any);

    return { data };
  } catch (e: any) {
    // RTK Query expects a FetchBaseQueryError-like shape for errors.
    return {
      error: {
        status: 'GENQL_ERROR' as any,
        data: e,
      },
    };
  }
};

export const Api = createApi({
  reducerPath: REDUCER_PATH_ZONO_SELLER_GRAPHQL_API,
  baseQuery: genqlBaseQuery,
  endpoints: () => ({}),
  tagTypes: [],
});
