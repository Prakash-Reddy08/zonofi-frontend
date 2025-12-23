import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import {
  getIsInvite,
  getRefreshToken,
  getToken,
  logOut,
  onRefreshToken,
  getIsLoggedInOnBehalf,
  getLoggedInOnBehalfWorkspaceId,
} from '../auth/slice';
import { getWorkspaceId } from '../workspace/slice';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { RootState } from '../root/root-types';
import { UserTokens } from '../auth/model';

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

export const REDUCER_PATH_ZONO_SELLER_API = 'zonoSellerApi';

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
        result.error?.originalStatus === 401) ||
      (isLoggedInOnBehalf && result.error?.status === 403)) &&
    !['sendOTP', 'verifyOTP'].includes(api.endpoint);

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
      const tokens = refreshResult.data as UserTokens;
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
