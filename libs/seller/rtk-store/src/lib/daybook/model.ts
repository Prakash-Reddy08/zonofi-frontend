import { number, string } from 'prop-types';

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

export interface CollectionReportRequest {
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  teamMemberId: string;
}

export interface CollectionReportResponse {
  amountPaid: number;
  bankAccountNumber: string;
  bankName: string;
  buyerWorkspaceId: string;
  createdDate: string;
  currencyCode: string;
  customerCode: string;
  customerName: string;
  id: string;
  instrumentDate: string;
  instrumentNumber: string;
  inviteId: string;
  invoices: { invoiceId: string }[];
  narration: string;
  paymentDate: string;
  paymentMode: string;
  paymentRefCode: string;
  paymentRequestId: string;
  paymentType: string;
  sellerWorkspaceId: string;
  source: string;
  status: string;
  teamMemberId: string;
  teamMemberName: string;
  updatedDate: string;
  upiId: string;
}

export interface CollectionSummaryReportResponse {
  payments: Payments[];
  totalAmount: number;
}
export interface Payments {
  paymentMode: string;
  amount: number;
}

export interface DownloadTeamMemberCollectionRequest {
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  teamMemberId?: string;
  format: string;
  paymentMode?: string;
  onlyCheques?: boolean;
  reportType?: string;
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
  format?: string;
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

export interface OutstandingSummaryOfTeamMember {
  totalDueAmount: number;
  totalDueInvoices: number;
  totalCustomers: number;
  totalTeamMembers: number;
  records: TeamMemberRecord[];
}

export interface TeamMemberRecord {
  dueDate: string;
  workspaceId: string;
  noOfDueInvoices: number;
  noOfCustomers: number;
  dueAmount: number;
  teamMemberName: string;
  teamMemberMobile: string;
  teamMemberId: string;
}

export interface OutstandingRouteSummaryRequest {
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  customerGroupId?: string;
  pageNo: number;
  sortBy: string;
  sortDirection: string;
  teamMemberId?: string;
}

export interface OutstandingRouteSummary {
  invoices: Invoice[];
  totalInvoices: number;
  summary: Summary;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

interface Invoice {
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  dueDate: string;
  invoiceAmount: number;
  paidAmount: number;
  irn: string;
  customerName: string;
  docType: string;
  gstin: any;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration: any;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
  customerCode: string;
  paymentDate: string;
}

export interface Summary {
  noOfTeamMembers: number;
  totalAmountCollected: number;
  totalInvoicesAmount: number;
  totalPaidInvoiceAmount: number;
  totalUnpaidInvoiceAmount: number;
  customerCount: number;
  teamMemberMobile: number;
  totalInvoices: number;
  teamMemberName: string;
  routeName: string;
}

export interface DueByCustomersResponse {
  totalInvoices: number;
  totalAmount: number;
  totalCustomers: number;
  pageNo: number;
  pageSize: number;
  records: CustomerData[];
  startRecord: number;
  endRecord: number;
  totalRecords: number;
}

interface CustomerData {
  inviteId: string;
  workspaceId: string;
  noOfInvoices: number;
  amount: number;
  dueDate: Date;
  customerName: string;
}

export interface DueByCustomersRequest {
  workspaceId: string;
  startDate: string;
  endDate: string;
  pageNo: number;
  sortBy: string;
  sortDirection: string;
}

export interface CustomerLedgerSummary {
  totalCredit: number;
  totalDebit: number;
  totalCreditTransaction: number;
  totalDebitTransaction: number;
  records: Record[];
  totalRecords: number;
  startRecord?: number;
  endRecord?: number;
}

interface Record {
  customerCode: string;
  customerName: string;
  workspaceId: string;
  inviteId: string;
  totalCredit: number;
  totalDebit: number;
  amountToPayOrReceive: number;
  countOfCreditTransaction: number;
  countOfDebitTransaction: number;
}

export interface CustomerLedgerSummaryReq {
  workspaceId: string;
  startDate: string;
  endDate: string;
  pageNo: number;
}

export interface downloadOutstandingSummaryRequest {
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  customerGroupId?: string;
  format: string;
  teamMemberId?: string;
}
