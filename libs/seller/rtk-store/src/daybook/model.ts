export interface DaybookDueByRouteRecordsResponse {
  totalRoutes: number;
  totalDueAmount: number;
  totalDueInvoices: number;
  totalCustomers: number;
  records?: RecordsEntity[] | null;
}
export interface RecordsEntity {
  dueDate: string;
  workspaceId: string;
  routeId: string;
  routeName: string;
  routeLineage?: null;
  dueAmount: number;
  noOfDueInvoices: number;
  noOfCustomers: number;
}

export interface DaybookDueByRouteRecordsRequest {
  workspaceId: string;
  startDate: string;
  endDate: string;
}

export interface DueTodayByCustomersRequest {
  workspaceId: string;
  startDate: string;
  endDate: string;
}

export interface DueTodayByCustomersResponse {
  amount: number;
  countOfCustomers: number;
  noOfInvoices: number;
  segment: string;
  color?: string;
}
