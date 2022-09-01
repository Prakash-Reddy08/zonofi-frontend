export interface Route {
  customerGroupName: string;
  customerGroupId: string;
}

export interface RouteResponse {
  routes: Route[];
  statusCode: number;
  message: string;
}
