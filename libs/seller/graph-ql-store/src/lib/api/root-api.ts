import {
  BaseQueryFn,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  FetchArgs,
  fetchBaseQuery,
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

import {
  getToken,
  getRefreshToken,
  getIsInvite,
  getIsLoggedInOnBehalf,
  getLoggedInOnBehalfWorkspaceId,
  onRefreshToken,
  logOut,
  store,
  RootState,
  getWorkspaceId,
  UserTokens,
  dispatch,
} from '@zonofi/seller-rtk-store';

type GenqlClientOptions = Parameters<typeof createGenqlClient>[0];

export type GenqlBaseQueryArgs =
  | {
      url?: string;
      params?: any;
      operation: 'query';
      request: Parameters<Client['query']>[0];
      clientOptions?: Omit<NonNullable<GenqlClientOptions>, 'url' | 'headers'>;
      headers?: HeadersInit;
    }
  | {
      url?: string;
      params?: any;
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

function appendParams(
  url: string,
  params?: Record<string, string | number | boolean | null | undefined>
): string {
  if (!params) return url;
  const u = new URL(url, 'http://localhost');
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    u.searchParams.set(k, String(v));
  }
  // If url was absolute, u.origin is real; if it was relative, we used a dummy origin.
  return /^https?:\/\//i.test(url)
    ? u.toString()
    : `${u.pathname}${u.search}${u.hash}`;
}

async function buildAuthHeaders(
  extra?: HeadersInit
): Promise<Record<string, string>> {
  const headers: Record<string, string> = {};

  // TODO: Remove this hardcoded token after testing 401 error handling
  const USE_HARDCODED_TOKEN = false; // Set to true to test 401 handling
  const HARDCODED_TOKEN_FOR_TESTING =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMTU4OWNlZGEtODFiOS00ZTNhLThhN2MtNGViOTY4ZDdlNTNmIiwid29ya3NwYWNlSWQiOiJhYmE5Yzc1MC1lYTM3LTRhMWYtOGQyNS0wMTRiMjIwOWI1MDUiLCJ3b3Jrc3BhY2VSb2xlcyI6WyJhZG0iXX0sImlhdCI6MTc2NzgzNzU5MSwiZXhwIjoxNzY3ODM4NzkxfQ.ykhGqwf3sz8UBDwyhjy2lOUGfM-ifQD2qNjSnF3Pqa4'; // Replace with an expired/invalid token

  const accessToken = USE_HARDCODED_TOKEN
    ? HARDCODED_TOKEN_FOR_TESTING
    : getToken(store.getState() as RootState);
  if (accessToken) {
    headers['authorization'] = `Bearer ${accessToken}`;
  }

  if (HASURA_ADMIN_SECRET) {
    headers['x-hasura-admin-secret'] = HASURA_ADMIN_SECRET;
  }

  if (!extra) return headers;
  if (extra instanceof Headers) {
    extra.forEach((v: string, k: string) => (headers[k] = v));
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

// Base query for refresh token API calls
const refreshTokenBaseQuery = fetchBaseQuery({
  baseUrl: getConfigValue('API_ENDPOINT'),
  prepareHeaders: (headers, { getState }) => {
    const accessToken = getToken(getState() as RootState);
    if (!headers.has('authorization') && accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
    }
    return headers;
  },
});

// Helper function to check if error is a 401
function is401Error(error: any): boolean {
  if (!error) return false;

  // Check if it's a FetchBaseQueryError with status 401
  if (
    error.status === 401 ||
    (error.status === 'PARSING_ERROR' && error.originalStatus === 401)
  ) {
    return true;
  }

  // Check if error message contains 401 or Unauthorized
  if (
    error.message &&
    (error.message.includes('401') || error.message.includes('Unauthorized'))
  ) {
    return true;
  }

  // Check if error data contains status 401
  if (error.data) {
    // If error.data is an Error object (thrown by fetcher for HTTP errors), check its message
    if (error.data instanceof Error) {
      const errorMessage = error.data.message || '';
      if (
        errorMessage.includes('401') ||
        errorMessage.includes('Unauthorized')
      ) {
        return true;
      }
    }

    if (typeof error.data === 'object') {
      // Check for direct status codes
      if (error.data.status === 401 || error.data.statusCode === 401) {
        return true;
      }

      // Check if it's a GenqlError with errors array (GraphQL errors)
      if (error.data.errors && Array.isArray(error.data.errors)) {
        const has401Error = error.data.errors.some(
          (err: any) =>
            err.extensions?.code === 'UNAUTHENTICATED' ||
            err.extensions?.status === 401 ||
            err.extensions?.http?.status === 401 ||
            err.message?.includes('401') ||
            err.message?.includes('Unauthorized')
        );
        if (has401Error) return true;
      }

      // Check error.data.message if it exists (for Error objects wrapped in data)
      if (
        error.data.message &&
        (error.data.message.includes('401') ||
          error.data.message.includes('Unauthorized'))
      ) {
        return true;
      }
    }
  }

  return false;
}

export const genqlBaseQuery: BaseQueryFn<
  GenqlBaseQueryArgs,
  unknown,
  FetchBaseQueryError,
  any,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  try {
    const resolvedUrl = resolveUrl(HASURA_GRAPHQL_ENDPOINT, args.url);
    const effectiveParams =
      args.params ??
      ({
        sellerWorkspaceId: getWorkspaceId(store.getState() as RootState),
      } as const);
    const url = appendParams(resolvedUrl, effectiveParams);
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

    return {
      data,
      meta: {
        request: new Request(url),
        response: {} as Response,
      } as FetchBaseQueryMeta,
    };
  } catch (e: any) {
    // RTK Query expects a FetchBaseQueryError-like shape for errors.
    return {
      error: {
        status: 'GENQL_ERROR' as any,
        data: e,
      },
      meta: {
        request: new Request(resolveUrl(HASURA_GRAPHQL_ENDPOINT, args.url)),
        response: {} as Response,
      } as FetchBaseQueryMeta,
    };
  }
};

export const genqlBaseQueryWithReauth: BaseQueryFn<
  GenqlBaseQueryArgs,
  unknown,
  FetchBaseQueryError,
  any,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  let result = await genqlBaseQuery(args, api, extraOptions);
  const state = store.getState() as RootState;
  const refreshToken = getRefreshToken(state);
  const accessToken = getToken(state);
  const isInvite = getIsInvite(state);
  const workspaceId = getWorkspaceId(state);
  const isLoggedInOnBehalf = getIsLoggedInOnBehalf(state);
  const loggedInOnBehalfWorkspaceId = getLoggedInOnBehalfWorkspaceId(state);

  const shouldAttemptRefresh =
    !isInvite &&
    is401Error(result.error) &&
    !['sendOTP', 'verifyOTP'].includes(api.endpoint as string);

  if (shouldAttemptRefresh) {
    const refreshResult = await refreshTokenBaseQuery(
      {
        url: isLoggedInOnBehalf
          ? 'regenerate/supportToken'
          : 'regenerate/token',
        method: 'POST',
        body: {
          refreshToken: refreshToken,
          token: accessToken,
          workspaceId: isLoggedInOnBehalf
            ? loggedInOnBehalfWorkspaceId
            : workspaceId,
        },
      } as FetchArgs,
      api,
      extraOptions
    );
    if (refreshResult.data) {
      const tokens = refreshResult.data as UserTokens;
      dispatch(onRefreshToken(tokens));

      // Invalidate the cached client to force fresh headers with new token
      _client = null;

      result = await genqlBaseQuery(args, api, extraOptions);
    } else {
      dispatch(logOut());
    }
  }
  return result;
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
  baseQuery: genqlBaseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: [],
});
