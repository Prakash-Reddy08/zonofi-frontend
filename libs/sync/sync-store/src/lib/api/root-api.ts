import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
// eslint-disable-next-line @nx/enforce-module-boundaries
import {
  store,
  getToken,
  getRefreshToken,
  logOut,
  onRefreshToken,
} from '@zonofi/sync-store';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';

const query = fetchBaseQuery({
  baseUrl: getConfigValue('API_ENDPOINT'),
  prepareHeaders: (headers) => {
    const accessToken = getToken(store.getState());
    if (!headers.has('authorization') && accessToken) {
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
  let result = await query(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshToken = getRefreshToken(store.getState());
    const accessToken = getToken(store.getState());

    if (refreshToken) {
      const refreshResult = await query(
        {
          url: 'regenerate/token',
          method: 'POST',
          body: { refreshToken, token: accessToken },
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        //@ts-ignore
        api.dispatch(onRefreshToken(refreshResult.data));
        result = await query(args, api, extraOptions);
      } else {
        api.dispatch(logOut());
      }
    } else {
      api.dispatch(logOut());
    }
  }
  return result;
};

export const Api = createApi({
  reducerPath: 'zoSyncApi',
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
});
