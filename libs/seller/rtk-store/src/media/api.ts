import { Api } from '../api';
import { MediaHeadersRequest, MediaRequest } from './model';

export const mediaApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getSignUrl: builder.mutation<any, MediaRequest>({
      query(MediaRequest) {
        return {
          url: `sign/url`,
          method: 'POST',
          body: MediaRequest,
        };
      },
    }),
    getSignUrlWithHeaders: builder.mutation<any, MediaHeadersRequest>({
      query(MediaHeadersRequest) {
        return {
          url: `sign/headers`,
          method: 'POST',
          body: MediaHeadersRequest,
        };
      },
    }),
  }),
});

export const { useGetSignUrlMutation, useGetSignUrlWithHeadersMutation } =
  mediaApi;
