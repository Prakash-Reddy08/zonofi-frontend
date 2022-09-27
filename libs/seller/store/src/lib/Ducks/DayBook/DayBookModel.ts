export interface DueTodayByCustomerSegment {
  amount?: number;
  countOfCustomers: number;
  noOfInvoices?: number;
  segment: string;
}

export interface CollectionByTeamMemberRequest {
  workspaceId: string;
  startDate: string;
  endDate: string;
}

export interface CollectionByTeamMember {
  teamMemberId: string;
  teamMemberName: string;
  workspaceId: string;
  noOfCustomer: number;
  noOfInvoices: number;
  amount: number;
}

export interface DueByRoute {
  dueDate: string;
  workspaceId: string;
  routeId: string;
  routeName: string;
  routeLineage: any;
  noOfDueInvoices: number;
  noOfCustomers: number;
  dueAmount: number;
}
