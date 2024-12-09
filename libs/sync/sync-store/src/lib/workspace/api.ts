import { Api } from '../api/root-api';
import {
  Workspace,
} from './model';

export const workspaceApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkspace: builder.query<Workspace[], void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const {
  useLazyGetWorkspaceQuery,
} = workspaceApi;
