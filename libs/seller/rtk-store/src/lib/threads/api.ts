import { Api } from '../api/root-api';
import {
  ThreadOld,
  SearchedThreadResponse,
  Member2,
  CreateThreadResponse,
} from './model';

export const threadsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getThreads: builder.query<ThreadOld[], number | void>({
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
    getThreadSearch: builder.query<
      SearchedThreadResponse,
      { workspaceId: string; threadSearch: string }
    >({
      query(args) {
        return {
          url: `channels/threads/search/${args.workspaceId}?searchKey=${args.threadSearch}`,
          method: 'GET',
        };
      },
      transformResponse: (response: SearchedThreadResponse) => {
        return response;
      },
    }),
    createSingleThread: builder.mutation<
      Member2,
      { workspaceId: string; user: { userId: string } }
    >({
      query: (args) => {
        return {
          url: `channels/threads/createSingleThread/${args.workspaceId}`,
          method: 'POST',
          body: args.user,
        };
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

export const {
  useLazyGetThreadsQuery,
  useLazyGetThreadSearchQuery,
  useCreateSingleThreadMutation,
  usePublishMessageToThreadMutation,
} = threadsApi;
