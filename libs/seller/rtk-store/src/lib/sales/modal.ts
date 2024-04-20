import { SortDirection } from '../helpers';

export interface CustomerByOrderValue {
  customerId: string;
  purchasedValue: string;
  ordersPlaced: string;
  customerName: string;
}

export type CustomerByOrderValueRes = CustomerByOrderValue[];

export interface CustomerByOrderValueReq {
  customerIds: string[];
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  sortBy: string;
  sortDirection: SortDirection;
  limit: number;
}

export interface SalesLeaderBoardReq {
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  teamMemberId: string;
  pageNo: number;
  pageSize: number;
}

export interface SalesLeaderBoardRes {
  leaderboard: Leaderboard[];
  teamMember: TeamMember;
}

interface Leaderboard {
  salesTeamMemberId: string;
  totalValue: string;
  position: number;
  name: string;
}

interface TeamMember {
  salesTeamMemberId: string;
  totalValue: string;
  position: number;
  name: string;
}

export type OrdersPlacedBySalesmanRes = OrdersPlaced[];

export interface OrdersPlaced {
  ordersPlaced: string;
}

export interface OrdersPlacedbySalesmanReq {
  startDate: string;
  endDate: string;
  teamMemberId: string;
  sellerWorkspaceId: string;
}
export interface SalesOrdersReportRes {
  summary: SalesOrdersSummary;
  data: SalesOrdersData[];
}

export interface SalesOrdersSummary {
  totalOrdersBySalesman: number;
  totalOrderByCustomer: number;
}

interface SalesOrdersData {
  noOfOrders: number;
  TotalCustomerOrders: number;
  orderDate: string;
}

export interface SalesInvoicesReportRes {
  invoicesRaised: number;
  data: SalesInvoicesData[];
}

export interface SalesInvoicesData {
  invoice_date_range: string;
  invoicesRaised: number;
}
export interface SalesPaymentsReportRes {
  paymentsMade: number;
  data: SalesPaymentsData[];
}

export interface SalesPaymentsData {
  payments_date_range: string;
  paymentsMaid: number;
}
export interface SalesReportRequest {
  startDate: string;
  endDate: string;
  teamMemberId: string;
  sellerWorkspaceId: string;
}

export type SalesOrdersReportReq = SalesReportRequest;
export type SalesInvoicesReportReq = SalesReportRequest;
export type SalesPaymentsReportReq = SalesReportRequest;
