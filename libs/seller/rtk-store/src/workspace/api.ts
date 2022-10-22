import { Api } from '../api';
import { Workspace } from './model';

export const workspaceApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkspace: builder.query<Workspace, void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
      transformResponse: (responseData: Workspace[]) => {
        return responseData[0];
      },
    }),
  }),
});

export const { useLazyGetWorkspaceQuery } = workspaceApi;
