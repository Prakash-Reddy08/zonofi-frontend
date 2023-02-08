import { Api } from '../../lib';
import { ThreadsResponse } from './model';

export const threadsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getThreads: builder.query<ThreadsResponse, number>({
      query(pageNumber) {
        return {
          url: `channels/threads?pageNo=${pageNumber}&pageSize=11`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useLazyGetThreadsQuery } = threadsApi;
