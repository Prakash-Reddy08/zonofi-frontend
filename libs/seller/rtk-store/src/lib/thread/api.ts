import _ from 'lodash';
import { Api } from '../api';
import { CreateIssueThread, SearchThreadsResponse, Thread } from './model';
import { upsertThread, updateCurrentThread } from './slice';

export const threadApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createIssueThread: builder.mutation<Thread | Thread[], CreateIssueThread>({
      query(arg) {
        return {
          url: `hub/communication-v2/api/threads/issue`,
          method: 'POST',
          body: arg,
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            const { data } = response;
            let thread: Thread;
            if (_.isArray(data)) {
              thread = data[0];
            } else {
              thread = data;
            }
            dispatch(
              upsertThread({
                [thread?.id]: {
                  id: thread?.id,
                  title: thread?.channelName,
                  latestMessage: thread?.channelName,
                  latestMessageTimeToken: Date.now() + '0000',
                },
              })
            );
            dispatch(updateCurrentThread(thread?.id));
          })
          .catch((error) => console.log(error));
      },
    }),
    searchThreads: builder.query<
      SearchThreadsResponse,
      {
        searchKey: string;
        sellerWorkspaceId: string;
      }
    >({
      query(arg) {
        return {
          url: `hub/communication-v2/api/threads`,
          method: 'GET',
          params: arg,
        };
      },
    }),
  }),
});

export const { useCreateIssueThreadMutation, useLazySearchThreadsQuery } =
  threadApi;
