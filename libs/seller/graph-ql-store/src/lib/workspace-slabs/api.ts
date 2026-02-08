import { Api, genqlBaseQuery } from '../api/root-api';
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
                  workspace_id: { _eq: arg.workspaceId },
                },
                order_by: [{ contribution: 'asc' }],
              },
              id: true,
              contribution: true,
              rewards: true,
              emoji: true,
              workspace_id: true,
            },
          },
        }),
        transformResponse: (response: {
          turnover_scheme_slabs: Array<{
            id: string;
            contribution: number;
            rewards: string | null;
            emoji: string | null;
            workspace_id: string;
          }>;
        }) => {
          return (response.turnover_scheme_slabs || []).map((slab) => ({
            id: slab.id,
            contribution: slab.contribution,
            reward: slab.rewards,
            emoji: slab.emoji,
            workspaceId: slab.workspace_id,
          }));
        },
      }
    ),

    /**
     * Upsert workspace slabs (delete existing and insert new ones)
     * Note: workspaceId filter doesn't work in delete where clause, so we fetch IDs first
     */
    upsertWorkspaceSlabs: builder.mutation<
      UpsertWorkspaceSlabsResponse,
      UpsertWorkspaceSlabsRequest
    >({
      queryFn: async (arg, api, extraOptions) => {
        // First, fetch existing slabs to get their IDs
        // workspaceId filter doesn't work in delete where clause, so we delete by IDs
        const fetchResult = await genqlBaseQuery(
          {
            url: 'turnover-schemes/graphql',
            operation: 'query',
            params: { sellerWorkspaceId: arg.sellerWorkspaceId },
            request: {
              turnover_scheme_slabs: {
                __args: {
                  where: {
                    workspace_id: { _eq: arg.workspaceId },
                  },
                },
                id: true,
                emoji: true,
              },
            },
          },
          api,
          extraOptions
        );

        const existingIds: string[] = [];
        if (
          fetchResult.data &&
          typeof fetchResult.data === 'object' &&
          'turnover_scheme_slabs' in fetchResult.data
        ) {
          const slabs = (fetchResult.data as any).turnover_scheme_slabs || [];
          existingIds.push(...slabs.map((slab: { id: string }) => slab.id));
        }

        // Build delete and insert mutation
        const request: any = {};

        // Delete existing slabs by IDs if any exist
        if (existingIds.length > 0) {
          request.delete_turnover_scheme_slabs = {
            __args: {
              where: {
                id: { _in: existingIds },
              },
            },
            affected_rows: true,
          };
        }

        // Insert new slabs if any
        if (arg.slabs.length > 0) {
          request.insert_turnover_scheme_slabs = {
            __args: {
              objects: arg.slabs.map((slab) => ({
                contribution: slab.contribution, // Database column: contribution
                rewards: slab.reward, // Database column: rewards (plural)
                emoji: slab.emoji, // Database column: emoji
                workspace_id: arg.workspaceId, // Database column: workspace_id (snake_case)
              })),
            },
            returning: {
              id: true,
              contribution: true, // Use database column name 'contribution'
              rewards: true, // Use database column name 'rewards' (plural)
              emoji: true, // Use database column name 'emoji'
              workspace_id: true, // Use database column name 'workspace_id' (snake_case)
            },
          };
        }

        // Execute the mutation
        const result = await genqlBaseQuery(
          {
            url: 'turnover-schemes/graphql',
            operation: 'mutation',
            params: { sellerWorkspaceId: arg.sellerWorkspaceId },
            request,
          },
          api,
          extraOptions
        );

        // Transform the response to map database column names to expected format
        if (result.data && typeof result.data === 'object') {
          const data = result.data as any;
          if (data.insert_turnover_scheme_slabs?.returning) {
            data.insert_turnover_scheme_slabs.returning =
              data.insert_turnover_scheme_slabs.returning.map((slab: any) => ({
                id: slab.id,
                contribution: slab.contribution, // Already correct
                reward: slab.rewards || slab.reward, // Map 'rewards' (plural) to 'reward' (singular)
                emoji: slab.emoji, // Map emoji field
                workspaceId: slab.workspace_id || slab.workspaceId, // Map 'workspace_id' to 'workspaceId'
              }));
          }
        }

        return result as {
          data: UpsertWorkspaceSlabsResponse;
          error?: undefined;
          meta?: any;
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
