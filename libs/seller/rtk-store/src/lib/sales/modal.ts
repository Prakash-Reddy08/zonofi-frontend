import { SortDirection } from '../filter';

export interface CustomerByOrderValue {
  customerId: string;
  purchasedValue: string;
  ordersPlaced: string;
  customerName: string;
}

export type CustomerByOrderValueRes = CustomerByOrderValue[];

export interface CustomerByOrderValueReq {
  inviteIds: string[];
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
  teamMemberId?: string;
  pageNo: number;
  pageSize: number;
  orderBy?: SalesOrderBy[];
  searchKeyword?: string;
}

interface SalesOrderBy {
  column: string;
  order: string;
}

export interface SalesLeaderBoardRes {
  data: Leaderboard[];
  teamMember: TeamMember;
  totalSalesPersons: string;
  totalCustomers: string;
  totalOrders: string;
  totalOrderValue: string;
  totalPaymentCollected: string;
  totalPaymentCollectedByUpi: string;
  totalPaymentCollectedByCash: string;
  totalPaymentCollectedByCheque: string;
  updatedAt: string;
  totalRecords: string;
  startRecord: number;
  endRecord: number;
}

interface Leaderboard {
  updatedAt: string;
  salesTeamMemberId: string;
  salesPersonsName: string;
  sellerworkspacename: string;
  customers: string;
  checkins: any;
  noOfOrders: string;
  totalSku: number;
  totalValue: string;
  totalInvoices: string;
  paymentCollected: string;
  paymentCollectedByUpi: string;
  paymentCollectedByCash: string;
  paymentCollectedByCheque: string;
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
  teamMemberId?: string;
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

export interface SalesClockInInfo {
  teamMemberId: string;
  workspaceId: string;
  clockIn: string;
  clockOut?: string;
  dateActive: string;
  id: string;
  createdDate: string;
  updatedDate: string;
}
export interface SalesClockInNOutRes {
  data: SalesClockInInfo;
  status: number;
  message?: string;
  response?: string;
}

export interface SalesClockInNOutReq {
  parms: {
    sellerWorkspaceId: string;
  };
  body: {
    teamMemberId: string;
    date: string;
    clockInTime?: string;
    clockOutTime?: string;
  };
}

export interface ClockInHistory {
  lastClockIn: string | null;
  clockIn: string | null;
  clockOut: string | null;
  totalWorkingHours: TotalWorkingHours;
}

export interface AttendanceRecord {
  date: string;
  clockIn: string | null;
  clockOut: string | null;
  totalWorkingHours: TotalWorkingHours,
}
export interface CheckinLocation {
  lat: number;
  lng: number;
}

export interface ClockInHistoryRes {
  totalRecords: number;
  records: ClockInRecord[];
}

export interface ClockInRecord {
  date: string;
  totalWorkingHours: TotalWorkingHours;
  dayActivity: DayActivity[];
}

export interface TotalWorkingHours {
  hours: number;
  minutes: number;
}

export interface DayActivity {
  clockIn: string;
  clockOut: string;
}
export interface ClockInHistoryReq {
  sellerWorkspaceId: string;
  teamMemberId: string;
  startDate: string;
  endDate: string;
}
