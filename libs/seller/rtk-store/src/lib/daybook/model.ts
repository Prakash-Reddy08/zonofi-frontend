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
  teamMemberId?: string;
  pageSize?: number;
  pageNo?: number;
  type?: string;
}

export interface CollectionReportResponse {
  payments: CollectionReportPayment[];
  totalAmountPaid?: number;
  totalPaymentsCount?: number;
  offlinePaymentsInfo?: CollectionReportOfflinePaymentsInfo;
  statusCode: number;
  responseStatus: string;
  total?: number;
  startRecord?: number;
  endRecord?: number;
}

export interface CollectionReportOfflinePaymentsInfo {
  PaymentType: string;
  totalAmountPaid: number;
  totalOfflnPayments: number;
}

export interface CollectionReportPayment {
  id: string;
  paymentRequestId: null;
  customerName: string;
  customerCode: string;
  paymentDate: Date;
  paymentRefCode: string;
  amountPaid: number;
  paymentType: string;
  paymentMode: string;
  upiId: null;
  inviteId: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: null;
  status: string;
  subStatus: string;
  createdDate: Date;
  updatedDate: Date;
  currencyCode: string;
  instrumentNumber: string;
  instrumentDate: Date;
  bankName: string;
  bankAccountNumber: string;
  narration: string;
  teamMemberId: string;
  teamMemberName: string;
  source: string;
  invoices: CollectionReportInvoice[];
}

export interface CollectionReportInvoice {
  id: string;
  createdDate: Date;
  updatedDate: Date;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: Date;
  dueDate: Date;
  invoiceAmount: number;
  paidAmount: number;
  irn: string;
  customerName: string;
  docType: string;
  gstin: null;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration: null;
  workspaceId: string;
  inviteId: string;
  docs: null;
  info: null;
  url: null;
  linkedWorkspacesId: string;
  locationId: null;
  amountCleared: number;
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
  inviteId?: string;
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
  pageNo?: number;
  pageSize?: number;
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
  startRecord?: number;
  endRecord?: number;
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
  pageNo?: number;
  pageSize?: number;
}

export interface downloadOutstandingSummaryRequest {
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  customerGroupId?: string;
  format: string;
  teamMemberId?: string;
}
