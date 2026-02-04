import type {
  query_rootGenqlSelection,
  mutation_rootGenqlSelection,
  turnover_scheme,
  turnover_scheme_slabs,
  turnover_scheme_mutation_response,
  Scalars,
} from '../graphql-generated';

// ==================== Request Types ====================

/**
 * Input type for creating a turnover scheme slab
 */
export interface TurnoverSchemeSlabInput {
  value: number; // The slab amount value (sent as-is, no conversion)
  reward: string; // Reward description text
}

/**
 * Hasura nested insert format for turnover scheme slabs
 */
export interface TurnoverSchemeSlabsInsert {
  data: TurnoverSchemeSlabInput[];
}

/**
 * Input type for creating a turnover scheme with slabs
 */
export interface CreateTurnoverSchemeInput {
  code: string;
  name: string;
  description?: string;
  start_date: string; // Format: YYYY-MM-DD
  end_date?: string; // Format: YYYY-MM-DD
  workspace_id: string;
  scheme_rule?: Record<string, any>; // JSON Rules Engine format: { "any": [...] } or { "all": [...] }
  turnover_scheme_slabs?: TurnoverSchemeSlabsInsert; // Optional - slabs are created separately
  sort_order?: number;
}

/**
 * Input type for updating a turnover scheme
 */
export interface UpdateTurnoverSchemeInput {
  id: string;
  code?: string;
  name?: string;
  description?: string;
  start_date?: string;
  end_date?: string;
  scheme_rule?: Record<string, any>; // JSON Rules Engine format: { "any": [...] } or { "all": [...] }
  fileName?: string;
  turnover_scheme_slabs?: TurnoverSchemeSlabsInsert; // Hasura nested insert format for updating slabs
  sort_order?: number;
  is_disabled?: boolean;
}

/**
 * Request type for fetching turnover schemes
 */
export interface GetTurnoverSchemesRequest {
  sellerWorkspaceId: string;
  query: query_rootGenqlSelection;
}

/**
 * Request type for creating a turnover scheme
 */
export interface CreateTurnoverSchemeRequest {
  sellerWorkspaceId: string;
  input: CreateTurnoverSchemeInput;
}

/**
 * Request type for updating a turnover scheme
 */
export interface UpdateTurnoverSchemeRequest {
  sellerWorkspaceId: string;
  input: UpdateTurnoverSchemeInput;
}

/**
 * Request type for deleting a turnover scheme
 */
export interface DeleteTurnoverSchemeRequest {
  sellerWorkspaceId: string;
  schemeId: string;
}

/**
 * Request type for fetching a single turnover scheme by ID
 */
export interface GetTurnoverSchemeByIdRequest {
  sellerWorkspaceId: string;
  schemeId: string;
}

// ==================== Response Types ====================

/**
 * Turnover scheme slab data
 */
export interface TurnoverSchemeSlab {
  id: string;
  value: number;
  reward: string;
  scheme_id?: string;
}

/**
 * Turnover scheme data
 * Note: turnover_scheme_slabs is optional because slabs are now workspace-level, not scheme-level
 * If slabs are needed, they should be queried separately using the workspace-slabs API
 */
export interface TurnoverSchemeData {
  id: string;
  code: string;
  name: string;
  description?: string | null;
  start_date: string;
  end_date?: string | null;
  workspace_id: string;
  scheme_rule?: Record<string, any> | null;
  sort_order?: number | null;
  created_at?: string | null;
  updated_at?: string | null;
  fileName?: string | null;
  turnover_scheme_slabs?: TurnoverSchemeSlab[]; // Optional - slabs are workspace-level
  is_disabled?: boolean;
  type?: 'POINTS' | 'VALUE' | null;
}

/**
 * Response type for fetching turnover schemes
 */
export interface GetTurnoverSchemesResponse {
  turnover_scheme: TurnoverSchemeData[];
  turnover_scheme_aggregate?: {
    aggregate?: {
      count?: number;
    } | null;
  };
}

/**
 * Response type for creating/updating turnover scheme
 */
export interface MutateTurnoverSchemeResponse {
  insert_turnover_scheme?: {
    returning: TurnoverSchemeData[];
  } | null;
  update_turnover_scheme?: {
    returning: TurnoverSchemeData[];
  } | null;
  update_turnover_scheme_by_pk?: TurnoverSchemeData | null;
  delete_turnover_scheme_by_pk?: TurnoverSchemeData | null;
}

/**
 * Response type for deleting turnover scheme
 */
export interface DeleteTurnoverSchemeResponse {
  delete_turnover_scheme_by_pk: TurnoverSchemeData | null;
}

// ==================== Query Selection Types ====================

/**
 * Standard query selection for turnover scheme
 * Note: turnover_scheme_slabs relationship is not available and must be queried separately if needed
 * Slabs are now workspace-level, not scheme-level
 */
export const TURNOVER_SCHEME_FIELDS = {
  id: true,
  code: true,
  name: true,
  description: true,
  start_date: true,
  end_date: true,
  workspace_id: true,
  scheme_rule: true,
  sort_order: true,
  created_at: true,
  updated_at: true,
  fileName: true,
  is_disabled: true,
  type: true,
} as const;
