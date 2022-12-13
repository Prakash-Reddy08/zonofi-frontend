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

export interface DaybookSummaryRequest {
  startDate: string;
  endDate: string;
}
export interface DaybookSummaryResponse {
  paid: number;
  unpaid: number;
  overdue: number;
  total: number;
  invoiceCount: number;
  customerCount: number;
  unpaidCustomerCount: number;
  unpaidInvoiceCount: number;
  statusCode: number;
  responseStatus: string;
}

export interface CollectionByTeamMemberRequest {
  workspaceId: string;
  startDate: string;
  endDate: string;
}

export interface CollectionByTeamMember {
  totalAmount: number;
  totalTeamMembers: number;
  records: CollectionByTeamMemberRecord[];
}
export interface CollectionByTeamMemberRecord {
  teamMemberId: string;
  teamMemberName: string;
  workspaceId: string;
  noOfCustomer: number;
  noOfInvoices: number;
  amount: number;
}
