// ==================== Request Types ====================

/**
 * Input type for creating/updating a workspace slab
 */
export interface WorkspaceSlabInput {
  contribution: number; // The contribution value (points or amount based on scheme type)
  reward: string | null; // Reward description text
  emoji: string | null; // Emoji for the reward
}

/**
 * Request type for fetching workspace slabs
 */
export interface GetWorkspaceSlabsRequest {
  sellerWorkspaceId: string;
  workspaceId: string;
}

/**
 * Request type for upserting workspace slabs
 */
export interface UpsertWorkspaceSlabsRequest {
  sellerWorkspaceId: string;
  workspaceId: string;
  slabs: WorkspaceSlabInput[];
}

// ==================== Response Types ====================

/**
 * Workspace slab data
 */
export interface WorkspaceSlab {
  id: string;
  contribution: number;
  reward: string | null;
  emoji: string | null;
  workspaceId: string;
}

/**
 * Response type for fetching workspace slabs (raw GraphQL response)
 * Note: The API transformResponse maps 'value' to 'contribution'
 */
export interface GetWorkspaceSlabsResponse {
  turnover_scheme_slabs: Array<{
    id: string;
    value: number;
    reward: string | null;
    emoji: string | null;
    workspaceId: string;
  }>;
}

/**
 * Response type for upserting workspace slabs
 */
export interface UpsertWorkspaceSlabsResponse {
  insert_turnover_scheme_slabs?: {
    returning: WorkspaceSlab[];
  } | null;
  delete_turnover_scheme_slabs?: {
    affected_rows: number;
  } | null;
}
