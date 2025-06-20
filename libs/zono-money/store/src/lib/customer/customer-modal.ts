import { store } from '@zonofi/zono-money-store';

export interface GetActiveCustomersRequest {
  sellerWorkspaceId: string;
  pageNo: number;
  pageSize: number;
  startDate: string;
  endDate: string;
}

export interface GetActiveCustomersResponse {
  activeUsers: ActiveCustomer[];
  pagination: Pagination;
}

export interface ActiveCustomer {
  phone: string;
  wabaId: string;
  workspaceId: string;
  inviteId: string;
  firstMessageOfMonth: string;
  lastMessageOfMonth: string;
  messageCount: number;
  customerName: string;
}

export interface Pagination {
  pageNo: number;
  pageSize: number;
  totalCount: number;
  startRecord: number;
  endRecord: number;
}

export interface ExludeActiveCustomerRequest {
  sellerWorkspaceId: string;
  exclude: boolean;
  inviteIds: string[];
}

export type ActiveCustRootState = ReturnType<typeof store.getState>;
