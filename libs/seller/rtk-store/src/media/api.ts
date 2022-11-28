import { Api } from '../api';
import { MediaRequest } from './model';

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
  }),
});

export const { useGetSignUrlMutation } = mediaApi;
