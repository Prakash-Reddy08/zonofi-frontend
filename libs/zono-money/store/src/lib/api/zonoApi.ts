/* eslint-disable @nx/enforce-module-boundaries */
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import {
  store,
  getToken,
  getRefreshToken,
  getWorkspaceId,
  onRefreshToken,
  logOut,
  getAppState,
  APP_TYPE,
} from '@zonofi/zono-money-store';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';

const REDUCER_PATH_ZONO_API = 'zonoAPI';

const baseQuery = fetchBaseQuery({
  baseUrl: getConfigValue('API_ENDPOINT'),
  prepareHeaders: (headers) => {
    console.log('baseUrl : ', getConfigValue('API_ENDPOINT'));
    const accessToken = getToken(store.getState());

    if (!headers.has('authorization') && accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
    }
    return headers;
  },
});

export const baseQueryWithReAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  any,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  const refreshToken = getRefreshToken(store.getState());
  const accessToken = getToken(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const appState = getAppState(store.getState());

  const shouldAttemptRefresh =
    (result.error?.status === 401 ||
      (result.error?.status === 'PARSING_ERROR' &&
        result.error?.originalStatus === 401)) &&
    api.endpoint !== 'verifyOTP';

  if (shouldAttemptRefresh) {
    //using js redirect to /error-screen
    if (appState !== APP_TYPE.ZONO_MONEY) {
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
    } else {
      window.location.href = '/error-screen';
    }
  }
  return result;
};

export const zonoApi = createApi({
  reducerPath: REDUCER_PATH_ZONO_API,
  baseQuery: baseQueryWithReAuth,
  endpoints: () => ({}),
  tagTypes: [
    'User',
    'Invoice',
    'Invoices',
    'PartyAccountBook',
    'WorkSpaceDetails',
    'CustomerInvite',
    'Payment',
    'BankAccount',
    'UPIAccount',
    'Rewards',
    'Profile',
    'Visits',
    'FiledOps',
  ],
});
