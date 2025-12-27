import {
  BaseQueryFn,
  FetchBaseQueryError,
  reactHooksModule,
} from '@reduxjs/toolkit/query/react';
import { buildCreateApi, coreModule } from '@reduxjs/toolkit/query';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import type { Client } from '../graphql-generated';
import { createClient as createGenqlClient } from '../graphql-generated';
import { GraphQLReduxContext } from '../root/redux-context';
import {
  createDispatchHook,
  createSelectorHook,
  createStoreHook,
} from 'react-redux';

export const HASURA_GRAPHQL_ENDPOINT = getConfigValue('HASURA_API_ENDPOINT');

export const HASURA_ADMIN_SECRET = getConfigValue('HASURA_ADMIN_SECRET_KEY');

export const REDUCER_PATH_ZONO_SELLER_GRAPHQL_API = 'zonoSellerGraphqlApi';

import { getToken, store, RootState } from '@zonofi/seller-rtk-store';

type GenqlClientOptions = Parameters<typeof createGenqlClient>[0];

export type GenqlBaseQueryArgs =
  | {
      /**
       * Optional URL suffix to append to HASURA_GRAPHQL_ENDPOINT.
       * If absolute (http/https), it will be used as-is.
       */
      url?: string;
      operation: 'query';
      request: Parameters<Client['query']>[0];
      clientOptions?: Omit<NonNullable<GenqlClientOptions>, 'url' | 'headers'>;
      headers?: HeadersInit;
    }
  | {
      /**
       * Optional URL suffix to append to HASURA_GRAPHQL_ENDPOINT.
       * If absolute (http/https), it will be used as-is.
       */
      url?: string;
      operation: 'mutation';
      request: Parameters<Client['mutation']>[0];
      clientOptions?: Omit<NonNullable<GenqlClientOptions>, 'url' | 'headers'>;
      headers?: HeadersInit;
    };

let _client: Client | null = null;

function resolveUrl(base: string, maybeSuffix?: string): string {
  if (!maybeSuffix) return base;
  if (/^https?:\/\//i.test(maybeSuffix)) return maybeSuffix;
  const a = base.endsWith('/') ? base.slice(0, -1) : base;
  const b = maybeSuffix.startsWith('/') ? maybeSuffix : `/${maybeSuffix}`;
  return `${a}${b}`;
}

async function buildAuthHeaders(
  extra?: HeadersInit
): Promise<Record<string, string>> {
  const headers: Record<string, string> = {};

  const accessToken = getToken(store.getState() as RootState);
  if (accessToken) {
    // Match existing codebase convention (lowercase key).
    headers['authorization'] = `Bearer ${accessToken}`;
  }

  // Include admin secret if provided via runtime config (optional).
  if (HASURA_ADMIN_SECRET) {
    headers['x-hasura-admin-secret'] = HASURA_ADMIN_SECRET;
  }

  // Genql fetcher already sets Content-Type, but keeping it explicit is fine.
  headers['content-type'] = 'application/json';

  if (!extra) return headers;

  // Normalize HeadersInit into a plain object (best-effort).
  if (extra instanceof Headers) {
    extra.forEach((v, k) => (headers[k] = v));
    return headers;
  }
  if (Array.isArray(extra)) {
    extra.forEach(([k, v]) => (headers[k] = v));
    return headers;
  }
  return { ...headers, ...(extra as Record<string, string>) };
}

function getClient(): Client {
  if (_client) return _client;
  _client = createGenqlClient({
    url: HASURA_GRAPHQL_ENDPOINT,
    headers: async () => buildAuthHeaders(),
  });

  return _client;
}

export const genqlBaseQuery: BaseQueryFn<
  GenqlBaseQueryArgs,
  unknown,
  FetchBaseQueryError
> = async (args) => {
  try {
    const url = resolveUrl(HASURA_GRAPHQL_ENDPOINT, args.url);
    const shouldCreateEphemeralClient =
      url !== HASURA_GRAPHQL_ENDPOINT ||
      Boolean(args.headers) ||
      Boolean(args.clientOptions);

    const client = shouldCreateEphemeralClient
      ? createGenqlClient({
          url,
          ...args.clientOptions,
          headers: async () => buildAuthHeaders(args.headers),
        })
      : getClient();

    const data =
      args.operation === 'mutation'
        ? await client.mutation(args.request as any)
        : await client.query(args.request as any);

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

const createGraphQLApi = buildCreateApi(
  coreModule(),
  reactHooksModule({
    hooks: {
      useDispatch: createDispatchHook(GraphQLReduxContext),
      useSelector: createSelectorHook(GraphQLReduxContext),
      useStore: createStoreHook(GraphQLReduxContext),
    },
  })
);

export const Api = createGraphQLApi({
  reducerPath: REDUCER_PATH_ZONO_SELLER_GRAPHQL_API,
  baseQuery: genqlBaseQuery,
  endpoints: () => ({}),
  tagTypes: [],
});
