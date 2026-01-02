import { Api } from '../api/root-api';
import {
  CreateTurnoverSchemeRequest,
  UpdateTurnoverSchemeRequest,
  DeleteTurnoverSchemeRequest,
  GetTurnoverSchemeByIdRequest,
  GetTurnoverSchemesRequest,
  GetTurnoverSchemesResponse,
  MutateTurnoverSchemeResponse,
  DeleteTurnoverSchemeResponse,
  TurnoverSchemeData,
  TURNOVER_SCHEME_FIELDS,
} from './model';

export const TurnoverSchemesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Get all turnover schemes with optional filtering
     */
    getTurnoverSchemes: builder.query<
      GetTurnoverSchemesResponse,
      GetTurnoverSchemesRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'query',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: arg.query,
      }),
    }),

    /**
     * Get a single turnover scheme by ID
     */
    getTurnoverSchemeById: builder.query<
      TurnoverSchemeData | null,
      GetTurnoverSchemeByIdRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'query',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: {
          turnover_scheme_by_pk: {
            __args: {
              id: arg.schemeId,
            },
            ...TURNOVER_SCHEME_FIELDS,
          },
        },
      }),
      transformResponse: (response: {
        turnover_scheme_by_pk: TurnoverSchemeData | null;
      }) => response.turnover_scheme_by_pk,
    }),

    /**
     * Create a new turnover scheme with slabs
     */
    createTurnoverScheme: builder.mutation<
      MutateTurnoverSchemeResponse,
      CreateTurnoverSchemeRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'mutation',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: {
          insert_turnover_scheme: {
            __args: {
              objects: [
                {
                  code: arg.input.code,
                  name: arg.input.name,
                  description: arg.input.description,
                  start_date: arg.input.start_date,
                  end_date: arg.input.end_date,
                  group_operator: arg.input.group_operator,
                  workspace_id: arg.input.workspace_id,
                  scheme_rule: arg.input.scheme_rule,
                  sort_order: arg.input.sort_order,
                  turnover_scheme_slabs: {
                    data: arg.input.slabs.map((slab) => ({
                      value: slab.value,
                      reward: slab.reward,
                    })),
                  },
                },
              ],
            },
            returning: TURNOVER_SCHEME_FIELDS,
          },
        },
      }),
    }),

    /**
     * Update an existing turnover scheme
     */
    updateTurnoverScheme: builder.mutation<
      MutateTurnoverSchemeResponse,
      UpdateTurnoverSchemeRequest
    >({
      query: (arg) => {
        const setInput: Record<string, any> = {};
        if (arg.input.code !== undefined) setInput.code = arg.input.code;
        if (arg.input.name !== undefined) setInput.name = arg.input.name;
        if (arg.input.description !== undefined)
          setInput.description = arg.input.description;
        if (arg.input.start_date !== undefined)
          setInput.start_date = arg.input.start_date;
        if (arg.input.end_date !== undefined)
          setInput.end_date = arg.input.end_date;
        if (arg.input.group_operator !== undefined)
          setInput.group_operator = arg.input.group_operator;
        if (arg.input.scheme_rule !== undefined)
          setInput.scheme_rule = arg.input.scheme_rule;
        if (arg.input.fileUrl !== undefined)
          setInput.fileUrl = arg.input.fileUrl;

        return {
          url: 'turnover-schemes/graphql',
          operation: 'mutation',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: {
            update_turnover_scheme_by_pk: {
              __args: {
                pk_columns: {
                  id: arg.input.id,
                },
                _set: setInput,
              },
              ...TURNOVER_SCHEME_FIELDS,
            },
          },
        };
      },
    }),

    /**
     * Delete a turnover scheme by ID
     */
    deleteTurnoverScheme: builder.mutation<
      DeleteTurnoverSchemeResponse,
      DeleteTurnoverSchemeRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'mutation',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: {
          delete_turnover_scheme_by_pk: {
            __args: {
              id: arg.schemeId,
            },
            id: true,
            code: true,
            name: true,
          },
        },
      }),
    }),

    /**
     * Get turnover schemes for a specific workspace
     */
    getTurnoverSchemesByWorkspace: builder.query<
      TurnoverSchemeData[],
      { sellerWorkspaceId: string; workspaceId: string }
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'query',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: {
          turnover_scheme: {
            __args: {
              where: {
                workspace_id: { _eq: arg.workspaceId },
              },
              order_by: [{ created_at: 'desc' }],
            },
            ...TURNOVER_SCHEME_FIELDS,
          },
        },
      }),
      transformResponse: (response: {
        turnover_scheme: TurnoverSchemeData[];
      }) => response.turnover_scheme,
    }),
  }),
});

export const {
  // Query hooks
  useGetTurnoverSchemesQuery,
  useLazyGetTurnoverSchemesQuery,
  useGetTurnoverSchemeByIdQuery,
  useLazyGetTurnoverSchemeByIdQuery,
  useGetTurnoverSchemesByWorkspaceQuery,
  useLazyGetTurnoverSchemesByWorkspaceQuery,
  // Mutation hooks
  useCreateTurnoverSchemeMutation,
  useUpdateTurnoverSchemeMutation,
  useDeleteTurnoverSchemeMutation,
} = TurnoverSchemesApi;
