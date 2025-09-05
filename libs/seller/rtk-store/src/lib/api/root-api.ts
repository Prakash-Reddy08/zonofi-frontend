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
  getIsInvite,
  getRefreshToken,
  getToken,
  logOut,
  onRefreshToken,
  getIsLoggedInOnBehalf,
  getLoggedInOnBehalfWorkspaceId,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
import { RootState } from '../root/root-types';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

export const REDUCER_PATH_ZONO_SELLER_API = 'zonoSellerApi';

const baseQuery = fetchBaseQuery({
  baseUrl: getConfigValue('API_ENDPOINT'),
  prepareHeaders: (headers, { getState }) => {
    const accessToken = getToken(getState() as RootState);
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
  let result = await baseQuery(args, api, extraOptions);
  const state = api.getState() as RootState;
  const refreshToken = getRefreshToken(state);
  const accessToken = getToken(state);
  const isInvite = getIsInvite(state);
  const workspaceId = getWorkspaceId(state);
  const isLoggedInOnBehalf = getIsLoggedInOnBehalf(state);
  const loggedInOnBehalfWorkspaceId = getLoggedInOnBehalfWorkspaceId(state);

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
      const tokens = refreshResult.data as RefreshTokenResponse;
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
  tagTypes: [
    'User',
    'Payment',
    'ActiveOrder',
    'TeamInvites',
    'Notifications',
    'CartSummary',
    'workspace',
    'userData',
    'UpdatePoFile',
    'cfaList',
    'divsionList',
    'teamMemberList',
    'sellerAction',
    'trip-stock',
    'trip-clockout',
    'wabaUserData',
    'userViewPreference',
    'FileList',
  ],
});
