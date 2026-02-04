import type {
  query_rootGenqlSelection,
  mutation_rootGenqlSelection,
  turnover_scheme_actions,
  Scalars,
} from '../graphql-generated';

// ==================== Request Types ====================

/**
 * Input type for creating a turnover scheme action
 */
export interface TurnoverSchemeActionInput {
  scheme_id: string;
  workspace_id: string;
  type: 'POINTS' | 'VALUE';
  quantity: number;
  points: number;
  quantity_multiplier?: number | null;
  contribution?: number | null;
  rule?: string | null; // 'INVOICE' | 'CUSTOM' for value-based schemes
}

/**
 * Input type for creating multiple turnover scheme actions
 */
export interface TurnoverSchemeActionsInsert {
  data: TurnoverSchemeActionInput[];
}

/**
 * Request type for fetching turnover scheme actions
 */
export interface GetTurnoverSchemeActionsRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}

/**
 * Request type for creating turnover scheme actions
 */
export interface CreateTurnoverSchemeActionsRequest {
  sellerWorkspaceId: string;
  input: TurnoverSchemeActionsInsert;
}

/**
 * Request type for updating a turnover scheme action
 */
export interface UpdateTurnoverSchemeActionRequest {
  sellerWorkspaceId: string;
  input: {
    id: string;
    quantity?: number;
    points?: number;
    quantity_multiplier?: number | null;
    contribution?: number | null;
    type?: 'POINTS' | 'VALUE';
    rule?: string | null;
  };
}

/**
 * Request type for deleting turnover scheme actions
 */
export interface DeleteTurnoverSchemeActionsRequest {
  sellerWorkspaceId: string;
  schemeId: string;
}

/**
 * Request type for fetching actions by scheme ID
 */
export interface GetTurnoverSchemeActionsBySchemeIdRequest {
  sellerWorkspaceId: string;
  schemeId: string;
}

// ==================== Response Types ====================

/**
 * Turnover scheme action data
 */
export interface TurnoverSchemeAction {
  id: string;
  scheme_id: string;
  workspace_id: string;
  type: 'POINTS' | 'VALUE';
  quantity: number;
  points: number;
  quantity_multiplier?: number | null;
  contribution?: number | null;
  rule?: string | null; // 'INVOICE' | 'CUSTOM' for value-based schemes
  created_at?: string | null;
  updated_at?: string | null;
}

/**
 * Response type for fetching turnover scheme actions
 */
export interface GetTurnoverSchemeActionsResponse {
  turnover_scheme_actions: TurnoverSchemeAction[];
}

/**
 * Response type for creating turnover scheme actions
 */
export interface CreateTurnoverSchemeActionsResponse {
  insert_turnover_scheme_actions: {
    returning: TurnoverSchemeAction[];
    affected_rows: number;
  };
}

/**
 * Response type for updating turnover scheme action
 */
export interface UpdateTurnoverSchemeActionResponse {
  update_turnover_scheme_actions_by_pk: TurnoverSchemeAction | null;
}

/**
 * Response type for deleting turnover scheme actions
 */
export interface DeleteTurnoverSchemeActionsResponse {
  delete_turnover_scheme_actions: {
    affected_rows: number;
  };
}

// ==================== Query Selection Types ====================

/**
 * Standard query selection for turnover scheme actions
 */
export const TURNOVER_SCHEME_ACTION_FIELDS = {
  id: true,
  scheme_id: true,
  workspace_id: true,
  type: true,
  quantity: true,
  points: true,
  quantity_multiplier: true,
  contribution: true,
  rule: true,
  created_at: true,
  updated_at: true,
} as const;
