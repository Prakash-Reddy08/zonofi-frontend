import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import { getConfigValue } from '@zonofi/common';
import {
  getIsInvite,
  getRefreshToken,
  getToken,
  logOut,
  onRefreshToken,
  getIsLoggedInOnBehalf,
  getLoggedInOnBehalfWorkspaceId,
  getWorkspaceId,
} from '../auth';
import { store } from '../root/store';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: getConfigValue('API_ENDPOINT'),
  prepareHeaders: (headers) => {
    const accessToken = getToken(store.getState());
    if (!headers.has('authorization') && accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
    }
    return headers;
  },
});

export const REDUCER_PATH_SIMULATOR_API = 'simulatorApi';

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  Record<string, unknown>,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  const refreshToken = getRefreshToken(store.getState());
  const accessToken = getToken(store.getState());
  const isInvite = getIsInvite(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const isLoggedInOnBehalf = getIsLoggedInOnBehalf(store.getState());
  const loggedInOnBehalfWorkspaceId = getLoggedInOnBehalfWorkspaceId(
    store.getState()
  );

  const shouldAttemptRefresh =
    !isInvite &&
    (result.error?.status === 401 ||
      (result.error?.status === 'PARSING_ERROR' &&
        result.error?.originalStatus === 401)) &&
    api.endpoint !== 'verifyOTP';

  if (shouldAttemptRefresh) {
    const refreshResult = await baseQuery(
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
      },
      api,
      extraOptions
    );
    if (refreshResult.data) {
      // @ts-expect-error - RefreshTokenResponse type assertion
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
  reducerPath: REDUCER_PATH_SIMULATOR_API,
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: ['User', 'Simulator', 'Campaign', 'Workspace', 'UserData'],
});
