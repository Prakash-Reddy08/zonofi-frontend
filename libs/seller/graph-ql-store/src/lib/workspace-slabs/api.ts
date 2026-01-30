import { Api } from '../api/root-api';
import {
  GetWorkspaceSlabsRequest,
  GetWorkspaceSlabsResponse,
  UpsertWorkspaceSlabsRequest,
  UpsertWorkspaceSlabsResponse,
  WorkspaceSlab,
} from './model';

export const WorkspaceSlabsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Get workspace slabs by workspaceId
     */
    getWorkspaceSlabs: builder.query<WorkspaceSlab[], GetWorkspaceSlabsRequest>(
      {
        query: (arg) => ({
          url: 'turnover-schemes/graphql',
          operation: 'query',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: {
            turnover_scheme_slabs: {
              __args: {
                where: {
                  workspaceId: { _eq: arg.workspaceId },
                },
                order_by: [{ value: 'asc' }],
              },
              id: true,
              value: true,
              reward: true,
              workspaceId: true,
            },
          },
        }),
        transformResponse: (response: {
          turnover_scheme_slabs: Array<{
            id: string;
            value: number;
            reward: string | null;
            workspaceId: string;
          }>;
        }) => {
          // Map GraphQL response (value) to our model (contribution)
          return (response.turnover_scheme_slabs || []).map((slab) => ({
            id: slab.id,
            contribution: slab.value,
            reward: slab.reward,
            workspaceId: slab.workspaceId,
          }));
        },
      }
    ),

    /**
     * Upsert workspace slabs (delete existing and insert new ones)
     */
    upsertWorkspaceSlabs: builder.mutation<
      UpsertWorkspaceSlabsResponse,
      UpsertWorkspaceSlabsRequest
    >({
      query: (arg) => {
        // First delete existing slabs for the workspace
        // Then insert new ones
        const request: any = {
          delete_turnover_scheme_slabs: {
            __args: {
              where: {
                workspaceId: { _eq: arg.workspaceId },
              },
            },
            affected_rows: true,
          },
        };

        // Insert new slabs if any
        if (arg.slabs.length > 0) {
          request.insert_turnover_scheme_slabs = {
            __args: {
              objects: arg.slabs.map((slab) => ({
                value: slab.contribution,
                reward: slab.reward,
                workspaceId: arg.workspaceId,
              })),
            },
            returning: {
              id: true,
              value: true,
              reward: true,
              workspaceId: true,
            },
          };
        }

        return {
          url: 'turnover-schemes/graphql',
          operation: 'mutation',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request,
        };
      },
    }),
  }),
});

export const {
  useGetWorkspaceSlabsQuery,
  useLazyGetWorkspaceSlabsQuery,
  useUpsertWorkspaceSlabsMutation,
} = WorkspaceSlabsApi;
