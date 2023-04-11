import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query/react';
import { dispatch, store } from '../../lib';
import {
  getRefreshToken,
  getToken,
  logOut,
  onRefreshToken,
  updateRetryPolicy,
  selectRetryPolicy,
  getWorkspaceId,
} from '../../lib';
import { getConfigValue } from '@zonofi/shared';
import moment from 'moment';

const MAX_FAILED_REQUESTS = 5;
const RETRY_AFTER_TIME_WINDOW = 30;

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

export const REDUCER_PATH_ZONO_SELLER_API = 'zonoSellerApi';

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://stage.zonocloud.zonoapp.com/',
  prepareHeaders: (headers) => {
    const accessToken = getToken(store.getState());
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
  const refreshToken = getRefreshToken(store.getState());
  const accessToken = getToken(store.getState());
  const retryPolicy = selectRetryPolicy(
    store.getState(),
    result.meta?.request?.url
  );
  const workspaceId = getWorkspaceId(store.getState());
  // const refreshToken = store.getState().userAuth.refreshToken;
  // const accessToken = store.getState().userAuth.token;
  if (result.data) {
    if (retryPolicy) {
      dispatch(
        updateRetryPolicy({
          id: result.meta?.request?.url || 'URL not received',
          params: {
            count: 0,
            time: moment().valueOf(),
          },
        })
      );
    }
  }
  console.log(
    'RakshitMaheshwari2',
    retryPolicy.count,
    retryPolicy.count < MAX_FAILED_REQUESTS
  );
  console.log(
    'RakshitMaheshwari',
    result.error,
    result?.error?.status === 401,
    retryPolicy.time >=
      moment().subtract(RETRY_AFTER_TIME_WINDOW, 'minutes').valueOf()
  );
  if (
    retryPolicy.time <
    moment().subtract(RETRY_AFTER_TIME_WINDOW, 'minutes').valueOf()
  ) {
    dispatch(
      updateRetryPolicy({
        id: result.meta?.request?.url || 'URL not received',
        params: {
          count: 0,
          time: moment().valueOf(),
        },
      })
    );
  }
  if (
    result.error &&
    result?.error?.status === 401 &&
    retryPolicy.count < MAX_FAILED_REQUESTS &&
    retryPolicy.time >=
      moment().subtract(RETRY_AFTER_TIME_WINDOW, 'minutes').valueOf()
  ) {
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
      let failedRequestCount = retryPolicy?.count || 0;
      dispatch(
        updateRetryPolicy({
          id: result.meta?.request?.url || 'URL not received',
          params: {
            count: ++failedRequestCount,
            time: moment().valueOf(),
          },
        })
      );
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
