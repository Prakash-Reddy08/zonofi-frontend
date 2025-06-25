/* eslint-disable @nx/enforce-module-boundaries */
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import { store, getToken } from '@zonofi/zono-money-store';
import _ from 'lodash';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
const REDUCER_PATH_ZONO_API = 'zonoAPI';

const baseQuery = fetchBaseQuery({
  baseUrl: getConfigValue('API_ENDPOINT'),
  prepareHeaders: (headers) => {
    const accessToken = getToken(store.getState());

    if (accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
    }

    return headers;
  },
});

export const baseQueryWithReAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  any,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);
  if (result?.error?.status === 401 || result?.error?.originalStatus === 401) {
    //using js redirect to /error-screen
    if (window.location.pathname.includes('seller'))
      window.location.href = '/seller/error-screen';
    else window.location.href = '/error-screen';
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
  ],
});
