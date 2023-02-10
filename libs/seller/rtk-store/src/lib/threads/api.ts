import { Api } from '../../lib';
import { CreateThreadResponse, Thread } from './model';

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
    publishMessageToThread: builder.mutation<
      CreateThreadResponse,
      {
        req: any;
        workspaceId: string;
      }
    >({
      query: (arg) => {
        return {
          url: `channels/publishToThread/${arg.workspaceId}`,
          body: arg.req,
          method: 'POST',
          responseHandler: (response) => response.text(),
        };
      },
    }),
  }),
});

export const { useLazyGetThreadsQuery, usePublishMessageToThreadMutation } =
  threadsApi;
