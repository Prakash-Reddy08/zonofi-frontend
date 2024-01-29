import { Api } from '../api';
import { CreateIssueThread, Thread } from './model';
import { upsertThread, updateCurrentThread } from './slice';

export const threadApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createIssueThread: builder.mutation<Thread, CreateIssueThread>({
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
            dispatch(
              upsertThread({
                [data.id]: {
                  id: data.id,
                  description: data.description,
                  latestMessage: data.description,
                  latestMessageTimeToken: Date.now() + '0000',
                },
              })
            );
            dispatch(updateCurrentThread(data.id));
          })
          .catch((error) => console.log(error));
      },
    }),
  }),
});

export const { useCreateIssueThreadMutation } = threadApi;
