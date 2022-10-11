import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import { sellerStore } from '../root/store';
import { getRefreshToken, getToken, logOut, onRefreshToken } from '../auth';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

export const REDUCER_PATH_ZONO_SELLER_API = 'zonoSellerApi';

const baseQuery = fetchBaseQuery({
  // baseUrl: getConfigValue('REQUEST_BASE_URL'),
  baseUrl: 'https://stage.zonocloud.zonoapp.com/',
  prepareHeaders: (headers) => {
    const accessToken = getToken(sellerStore.getState());
    // const accessToken =
    //   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMmRiZTRjZjEtN2JhZS00ODE0LWIxMDQtZjcxZTMyNzAyM2M2In0sImlhdCI6MTY2NTE0MDg5NCwiZXhwIjoxNjY1MjI3Mjk0fQ.nc27FBGdrudAlySyzothQqzG2NhnoOixVkiGdOAly14';
    // if (accessToken) {
    //   headers.set('authorization', `Bearer ${accessToken}`);
    // }
    headers.set(
      'authorization',
      `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiMmRiZTRjZjEtN2JhZS00ODE0LWIxMDQtZjcxZTMyNzAyM2M2In0sImlhdCI6MTY2NTQ4MTU0MSwiZXhwIjoxNjY1NTY3OTQxfQ.yBdDrNfIc6coNOOXCeXT0Y-HkH87KcSnZ-XbX7sc0B8`
    );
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
  const refreshToken = getRefreshToken(sellerStore.getState());
  const accessToken = getToken(sellerStore.getState());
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

export const sellerApi = createApi({
  reducerPath: REDUCER_PATH_ZONO_SELLER_API,
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: ['User', 'BankAccount'],
});
