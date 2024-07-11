import { SortDirection } from '../filter';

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
  teamMemberId: string;
}

export interface OrdersPlacedbySalesmanReq {
  startDate: string;
  endDate: string;
  teamMemberIds: string[];
  sellerWorkspaceId: string;
}
export type SalesOrdersReportRes = SalesOrdersData[];
interface SalesOrdersData {
  order_date_range: string;
  totalOrdersBySalesman: number;
  totalOrderByCustomer: number;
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
  paymentsMade: number;
}
export interface SalesReportRequest {
  startDate: string;
  endDate: string;
  teamMemberId: string;
  sellerWorkspaceId: string;
  allowCache?: boolean;
}

export type SalesOrdersReportReq = SalesReportRequest;
export type SalesInvoicesReportReq = SalesReportRequest;
export type SalesPaymentsReportReq = SalesReportRequest;
export interface OrdersPlacedBySalesManForCustomerReq {
  teamMemberId: string;
  startDate: string;
  endDate: string;
  sellerWorkspaceId: string;
}
export type OrdersPlacedBySalesManForCustomerRes =
  OrdersPlacedBySalesManForCustomer[];

export interface OrdersPlacedBySalesManForCustomer {
  ordersPlaced: string;
  teamMemberId: string;
  customerId: string;
}
