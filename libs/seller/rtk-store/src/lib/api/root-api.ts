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
  store,
  getRefreshToken,
  getToken,
  logOut,
  onRefreshToken,
} from '../../lib';
import { getConfigValue } from '../helpers';
// import Config from 'react-native-config';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

export const REDUCER_PATH_ZONO_SELLER_API = 'zonoSellerApi';

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://api-qa.beta.pharmconnect.com/', // getConfigValue('API_ENDPOINT'),
  prepareHeaders: (headers) => {
    // const accessToken = getToken(store.getState());

    const accessToken =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiOTYwNGZlZGEtYWFmNi00MzVhLWIzNWEtYmVhMzQ0MDRiYzE2Iiwid29ya3NwYWNlSWQiOiI2MzEwYzBjZi1hYTRkLTQwZTktYjg4NC05NTE5NDk0OTkwYWEiLCJpc1ByaW5jaXBhbCI6dHJ1ZSwid29ya3NwYWNlUm9sZXMiOltdfSwiaWF0IjoxNjkyMzUyOTU0LCJleHAiOjE2OTQ3NzIxNTR9.TfjZwPrVslzM3JFrOlZeGyj7D85aZ5kERpDCYrrHZYc';
    console.log(accessToken, 'accessToken');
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
  // const refreshToken = getRefreshToken(store.getState());
  const refreshToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiOTYwNGZlZGEtYWFmNi00MzVhLWIzNWEtYmVhMzQ0MDRiYzE2Iiwid29ya3NwYWNlSWQiOiIiLCJpc1ByaW5jaXBhbCI6ZmFsc2UsIndvcmtzcGFjZVJvbGVzIjpbXX0sImlhdCI6MTY4NzQxODI3MiwiZXhwIjoxNzE4OTU0MjcyfQ.BBhsEvtwNWju6RZu4uxutug1PI0xaThuI4lVKCuDsZA';
  // const accessToken = getToken(store.getState());
  const accessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiOTYwNGZlZGEtYWFmNi00MzVhLWIzNWEtYmVhMzQ0MDRiYzE2Iiwid29ya3NwYWNlSWQiOiI2MzEwYzBjZi1hYTRkLTQwZTktYjg4NC05NTE5NDk0OTkwYWEiLCJpc1ByaW5jaXBhbCI6dHJ1ZSwid29ya3NwYWNlUm9sZXMiOltdfSwiaWF0IjoxNjkyMzUyOTU0LCJleHAiOjE2OTQ3NzIxNTR9.TfjZwPrVslzM3JFrOlZeGyj7D85aZ5kERpDCYrrHZYc';
  const isInvite = getIsInvite(store.getState());
  // const refreshToken = store.getState().userAuth.refreshToken;
  // const accessToken = store.getState().userAuth.token;

  if (!isInvite && result.error && result.error.status === 401) {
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

export const Api = createApi({
  reducerPath: REDUCER_PATH_ZONO_SELLER_API,
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: ['User', 'Payment', 'ActiveOrder'],
});
