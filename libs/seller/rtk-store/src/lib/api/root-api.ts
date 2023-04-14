import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import { getWorkspaceId, store } from '../../lib';
import { getRefreshToken, getToken, logOut, onRefreshToken } from '../../lib';
import { getConfigValue } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/zono-money-helpers';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

export const REDUCER_PATH_ZONO_SELLER_API = 'zonoSellerApi';

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://stage.zonocloud.zonoapp.com/',
  prepareHeaders: (headers) => {
    const accessToken = getToken(store.getState());
    console.log(accessToken, 'accessToken');
    if (accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
    }
    return headers;
  },
});

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  any,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  const refreshToken = getRefreshToken(store.getState());
  const accessToken = getToken(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  // const refreshToken = store.getState().userAuth.refreshToken;
  // const accessToken = store.getState().userAuth.token;

  if (result.error && result.error.status === 401) {
    const refreshResult = await baseQuery(
      {
        url: 'regenerate/token',
        method: 'POST',
        body: {
          refreshToken: refreshToken,
          token: accessToken,
          workspaceId: workspaceId,
        },
      },
      api,
      extraOptions
    );
    if (refreshResult.data) {
      //@ts-ignore
      const tokens: RefreshTokenResponse = refreshResult.data;
      api.dispatch(onRefreshToken(tokens));
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logOut());
    }
  }
  return result;
};

export const Api = createApi({
  reducerPath: REDUCER_PATH_ZONO_SELLER_API,
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: ['User', 'Payment', 'ActiveOrder'],
});
