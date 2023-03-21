import { Api } from '../../lib';
import { Workspace, WorkspacePostRequest } from './model';
import { updateChannels } from '../channels';
import { addWorkspace } from './slice';
import _ from 'lodash';

export const workspaceApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkspace: builder.query<Workspace[], void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const workspaces = data.map((x) => ({
            ...x,
            isInZonoMoney: true,
            isPaymentInvoicesAvailable: true,
          }));
          dispatch(addWorkspace(workspaces));
          data.map(async (workspace) => {
            //defaultChannels
            if (workspace?.channels) {
              await dispatch(updateChannels(workspace.channels));
            }
            //principalChannels
            if (workspace?.principal) {
              workspace?.principal.map((principal) => {
                if (principal?.channels) {
                  dispatch(updateChannels(principal.channels));
                }
              });
            }
          });
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    createWorkspace: builder.mutation<Workspace, WorkspacePostRequest>({
      query(arg) {
        return { url: `workspaces`, method: 'POST', body: arg };
      },
    }),
  }),
});

export const { useLazyGetWorkspaceQuery, useCreateWorkspaceMutation } =
  workspaceApi;
