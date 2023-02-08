import { Api } from '../../lib';
import { Thread } from './model';

export const threadsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getThreads: builder.query<Thread[], number>({
      query(pageNumber) {
        return {
          url: `channels/threads?pageNo=${pageNumber}&pageSize=11`,
          method: 'GET',
        };
      },
      transformResponse: (response: any) => {
        return response?.records;
      },
    }),
  }),
});

export const { useLazyGetThreadsQuery } = threadsApi;
