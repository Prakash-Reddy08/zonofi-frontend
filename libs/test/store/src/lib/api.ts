import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';

export const REDUCER_PATH_ZONO_SELLER_API = 'baseApi';

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://test-api.com/',
  //   prepareHeaders: (headers) => {
  //     const accessToken = getToken(store.getState());
  //     if (!headers.has('authorization') && accessToken) {
  //       headers.set('authorization', `Bearer ${accessToken}`);
  //     }
  //     return headers;
  //   },
});
export const Api = createApi({
  reducerPath: REDUCER_PATH_ZONO_SELLER_API,
  baseQuery: baseQuery,
  endpoints: () => ({}),
  tagTypes: [],
});
