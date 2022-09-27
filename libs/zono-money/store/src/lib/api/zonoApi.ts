import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';

// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  store,
  getToken,
  getRefreshToken,
  onRefreshToken,
  logOut,
  getAppType,
  getFCAppType,
  getFCToken,
  getFCRefreshToken,
  fieldCollectionRefreshToken,
  fieldCollectionLogOut,
} from '@zonofi/zono-money-store';

import { AppType, getConfigValue } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
export const REDUCER_PATH_ZONO_API = 'zonoAPI';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

const getType = () => {
  if (!_.isUndefined(getAppType(store.getState()))) {
    return true;
  } else {
    return false;
  }
};

const baseQuery = fetchBaseQuery({
  baseUrl: getConfigValue('REQUEST_BASE_URL'),
  prepareHeaders: (headers) => {
    const accessToken = getType()
      ? getToken(store.getState())
      : getFCToken(store.getState());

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
  const type = getType();
  const refreshToken = type
    ? getRefreshToken(store.getState())
    : getFCRefreshToken(store.getState());
  const accessToken = type
    ? getToken(store.getState())
    : getFCToken(store.getState());
  if (result.error && result.error.status === 401) {
    const refreshResult = await baseQuery(
      {
        url: 'regenerate/token',
        method: 'POST',
        body: {
          refreshToken: refreshToken,
          token: accessToken,
        },
      },
      api,
      extraOptions
    );
    if (refreshResult.data) {
      //@ts-ignore
      const tokens: RefreshTokenResponse = refreshResult.data;

      type
        ? api.dispatch(onRefreshToken(tokens))
        : api.dispatch(fieldCollectionRefreshToken(tokens));
      result = await baseQuery(args, api, extraOptions);
    } else {
      type ? api.dispatch(logOut()) : api.dispatch(fieldCollectionLogOut());
    }
  }
  return result;
};

export const zonoApi = createApi({
  reducerPath: REDUCER_PATH_ZONO_API,
  baseQuery: baseQueryWithReauth,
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
  ],
});
