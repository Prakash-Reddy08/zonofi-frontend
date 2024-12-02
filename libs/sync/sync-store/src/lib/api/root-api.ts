import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import { store,  getToken} from '@zonofi/sync-store';

const query = fetchBaseQuery({
  baseUrl: process.env['NX_API_ENDPOINT'],
  prepareHeaders: (headers) => {
    const accessToken = getToken(store.getState());
    if (!headers.has('authorization') && accessToken) {
      headers.set('authorization', `Bearer ${accessToken}`);
    }
    return headers;
  },
});

export const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  any,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  let result = await query(args, api, extraOptions);
  return result;
};

export const Api = createApi({
  reducerPath: 'zoSyncApi',
  baseQuery: baseQuery,
  endpoints: () => ({}),
});
