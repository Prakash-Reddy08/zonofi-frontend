import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const REDUCER_PATH_ZONO_API = 'zonoAPI';

export const zonoApi = createApi({
  reducerPath: REDUCER_PATH_ZONO_API,
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://stage.zonocloud.zonoapp.com/',
  }),

  endpoints: () => ({}),
  tagTypes: ['User'],
});
