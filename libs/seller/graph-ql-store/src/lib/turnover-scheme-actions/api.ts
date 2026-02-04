import { Api } from '../api/root-api';
import {
  CreateTurnoverSchemeActionsRequest,
  UpdateTurnoverSchemeActionRequest,
  DeleteTurnoverSchemeActionsRequest,
  GetTurnoverSchemeActionsBySchemeIdRequest,
  GetTurnoverSchemeActionsRequest,
  GetTurnoverSchemeActionsResponse,
  CreateTurnoverSchemeActionsResponse,
  UpdateTurnoverSchemeActionResponse,
  DeleteTurnoverSchemeActionsResponse,
  TurnoverSchemeAction,
  TURNOVER_SCHEME_ACTION_FIELDS,
} from './model';

export const TurnoverSchemeActionsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Get turnover scheme actions with optional filtering
     */
    getTurnoverSchemeActions: builder.query<
      GetTurnoverSchemeActionsResponse,
      GetTurnoverSchemeActionsRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'query',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: arg.query,
      }),
    }),

    /**
     * Get turnover scheme actions by scheme ID
     */
    getTurnoverSchemeActionsBySchemeId: builder.query<
      TurnoverSchemeAction[],
      GetTurnoverSchemeActionsBySchemeIdRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'query',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: {
          turnover_scheme_actions: {
            __args: {
              where: {
                scheme_id: { _eq: arg.schemeId },
              },
              order_by: [{ created_at: 'asc' }],
            },
            ...TURNOVER_SCHEME_ACTION_FIELDS,
          },
        },
      }),
      transformResponse: (response: {
        turnover_scheme_actions: TurnoverSchemeAction[];
      }) => response.turnover_scheme_actions,
    }),

    /**
     * Create turnover scheme actions
     */
    createTurnoverSchemeActions: builder.mutation<
      CreateTurnoverSchemeActionsResponse,
      CreateTurnoverSchemeActionsRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'mutation',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: {
          insert_turnover_scheme_actions: {
            __args: {
              objects: arg.input.data,
            },
            returning: TURNOVER_SCHEME_ACTION_FIELDS,
            affected_rows: true,
          },
        },
      }),
    }),

    /**
     * Update a turnover scheme action
     */
    updateTurnoverSchemeAction: builder.mutation<
      UpdateTurnoverSchemeActionResponse,
      UpdateTurnoverSchemeActionRequest
    >({
      query: (arg) => {
        const setInput: Record<string, any> = {};
        if (arg.input.quantity !== undefined)
          setInput.quantity = arg.input.quantity;
        if (arg.input.points !== undefined) setInput.points = arg.input.points;
        if (arg.input.quantity_multiplier !== undefined)
          setInput.quantity_multiplier = arg.input.quantity_multiplier;
        if (arg.input.contribution !== undefined)
          setInput.contribution = arg.input.contribution;
        if (arg.input.type !== undefined) setInput.type = arg.input.type;
        if (arg.input.rule !== undefined) setInput.rule = arg.input.rule;

        return {
          url: 'turnover-schemes/graphql',
          operation: 'mutation',
          params: { sellerWorkspaceId: arg.sellerWorkspaceId },
          request: {
            update_turnover_scheme_actions_by_pk: {
              __args: {
                pk_columns: {
                  id: arg.input.id,
                },
                _set: setInput,
              },
              ...TURNOVER_SCHEME_ACTION_FIELDS,
            },
          },
        };
      },
    }),

    /**
     * Delete turnover scheme actions by scheme ID
     */
    deleteTurnoverSchemeActions: builder.mutation<
      DeleteTurnoverSchemeActionsResponse,
      DeleteTurnoverSchemeActionsRequest
    >({
      query: (arg) => ({
        url: 'turnover-schemes/graphql',
        operation: 'mutation',
        params: { sellerWorkspaceId: arg.sellerWorkspaceId },
        request: {
          delete_turnover_scheme_actions: {
            __args: {
              where: {
                scheme_id: { _eq: arg.schemeId },
              },
            },
            affected_rows: true,
          },
        },
      }),
    }),
  }),
});

export const {
  // Query hooks
  useGetTurnoverSchemeActionsQuery,
  useLazyGetTurnoverSchemeActionsQuery,
  useGetTurnoverSchemeActionsBySchemeIdQuery,
  useLazyGetTurnoverSchemeActionsBySchemeIdQuery,
  // Mutation hooks
  useCreateTurnoverSchemeActionsMutation,
  useUpdateTurnoverSchemeActionMutation,
  useDeleteTurnoverSchemeActionsMutation,
} = TurnoverSchemeActionsApi;
