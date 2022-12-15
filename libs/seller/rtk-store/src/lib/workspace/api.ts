import { Api,WorkspaceD,WorkspacePostRequest,updateChannels } from '../../lib';
import _ from 'lodash';

export const workspaceApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkspace: builder.query<WorkspaceD[], void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          data.map(async (workspace) => {
            //defaultChannels
            if (workspace?.channels) {
              await dispatch(updateChannels(workspace.channels));
            }
            //principalChannels
            if (workspace?.principal) {
              workspace?.principal.map(async (principal) => {
                if (principal?.channels) {
                  await dispatch(updateChannels(principal.channels));
                }
              });
            }
          });
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    createWorkspace: builder.mutation<WorkspaceD, WorkspacePostRequest>({
      query(arg) {
        return { url: `workspaces`, method: 'POST', body: arg };
      },
    }),
  }),
});

export const { useLazyGetWorkspaceQuery, useCreateWorkspaceMutation } =
  workspaceApi;
