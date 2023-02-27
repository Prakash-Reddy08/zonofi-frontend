import {
    BaseQueryFn,
    createApi,
    FetchArgs,
    fetchBaseQuery,
    FetchBaseQueryError,
    FetchBaseQueryMeta,
  } from '@reduxjs/toolkit/query/react';
  import { store } from '../../lib';
  import { getRefreshToken, getToken, logOut, onRefreshToken } from '../../lib';
  import _ from 'lodash';
  
  
  interface RefreshTokenResponse {
    refreshToken: string;
    token: string;
  }
  
  const REDUCER_PATH_ZONO_SELLER_API = 'zonoIntegrationSellerApi';
  
  const baseQuery = fetchBaseQuery({
    baseUrl: 'https://integration.zonoapp.com/stage/',
    
    prepareHeaders: (headers) => {
      const accessToken = getToken(store.getState());
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiODNkM2ZkNWYtZmQzMy00ZjhjLWFlOWYtYjIyMWFlOGQwYjk1In0sImlhdCI6MTY3NzQ4NDk4NCwiZXhwIjoxNjc5OTA0MTg0fQ.w7OpZD4r0LlhSlFghzkhT_5Z-CsrygTdYWWb3n7og9s'
      const TOKEN = !_.isUndefined(accessToken) ? accessToken : token
      
      if (TOKEN) {
        headers.set('authorization', `Bearer ${TOKEN}`);
      }
      return headers;
    },
  });
  
  const baseQueryWithReauth: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError,
    any,
    FetchBaseQueryMeta
  > = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);
    const refreshToken = getRefreshToken(store.getState());
    const accessToken = getToken(store.getState());
    // const refreshToken = store.getState().userAuth.refreshToken;
    // const accessToken = store.getState().userAuth.token;
  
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
  
  
  export const API = createApi({
    reducerPath: REDUCER_PATH_ZONO_SELLER_API,
    baseQuery: baseQueryWithReauth,
    endpoints: () => ({}),
    tagTypes: ['User', 'Payment'],
  })