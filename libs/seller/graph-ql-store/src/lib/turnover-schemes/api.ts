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
                  workspace_id: arg.input.workspace_id,
                  scheme_rule: arg.input.scheme_rule,
                  sort_order: arg.input.sort_order,
                  type: arg.input.type,
                  turnover_scheme_slabs: arg.input.turnover_scheme_slabs,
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
        if (arg.input.scheme_rule !== undefined)
          setInput.scheme_rule = arg.input.scheme_rule;
        if (arg.input.fileName !== undefined)
          setInput.fileName = arg.input.fileName;
        if (arg.input.sort_order !== undefined)
          setInput.sort_order = arg.input.sort_order;
        if (arg.input.type !== undefined) setInput.type = arg.input.type;

        // Build the mutation request
        const request: any = {
          update_turnover_scheme_by_pk: {
            __args: {
              pk_columns: {
                id: arg.input.id,
              },
              _set: setInput,
            },
            ...TURNOVER_SCHEME_FIELDS,
          },
        };

        // If slabs are provided, delete existing slabs and insert new ones
        if (arg.input.turnover_scheme_slabs) {
          request.delete_turnover_scheme_slabs = {
            __args: {
              where: {
                scheme_id: {
                  _eq: arg.input.id,
                },
              },
            },
            affected_rows: true,
          };

          request.insert_turnover_scheme_slabs = {
            __args: {
              objects: arg.input.turnover_scheme_slabs.data.map((slab) => ({
                scheme_id: arg.input.id,
                value: slab.value,
                reward: slab.reward,
              })),
            },
            affected_rows: true,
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
