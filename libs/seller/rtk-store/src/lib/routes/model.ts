export interface RouteRequest {
  workspaceId: string;
  hierarchy: string;
}

export type RouteResponse = RouteRecord[];

export interface RouteRecord {
  customerGroupName: string;
  customerGroupId: string;
}
