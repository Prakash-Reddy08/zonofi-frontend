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
} from '@zonofi/store';

import { getConfigValue, isWeb } from '@zonofi/helpers';
export const REDUCER_PATH_ZONO_API = 'zonoAPI';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: isWeb()  ? getConfigValue('REQUEST_BASE_URL') : 'https://stage.zonocloud.zonoapp.com/',
  prepareHeaders: (headers) => {
    // const accessToken = getToken(store.getState());
    const accessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGllbnRJZCI6ImFiaGF5diIsIndvcmtzcGFjZUlkIjoiZTRiMTcyNjgtYjczNC00NTBmLTgzNzEtNmY4YWY0MzFmMjNmIiwiZXhwIjoxNjE3OTA4ODM4LCJpYXQiOjE2MTU0ODk2Mzl9.5FWhtzhf6jeCM2uw4LZv50zls37ZDMHX7mSKbIuOwx8'
    // if (accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
    // }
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
      api.dispatch(onRefreshToken(tokens));
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logOut());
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
    'Profile'
  ],
});
