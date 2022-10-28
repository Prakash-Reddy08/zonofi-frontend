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
  totalAmount: number;
  totalTeamMembers: number;
  records: Record[];
}
export interface Record {
  teamMemberId: string;
  teamMemberName: string;
  workspaceId: string;
  noOfCustomer: number;
  noOfInvoices: number;
  amount: number;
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
export interface DueByRoute {
  totalRoutes: number;
  totalDueAmount: number;
  totalDueInvoices: number;
  totalCustomers: number;
  records: RoutesRecord[];
}

export interface RoutesRecord {
  dueDate: string;
  workspaceId: string;
  routeId: string;
  routeName: string;
  routeLineage: any;
  noOfDueInvoices: number;
  noOfCustomers: number;
  dueAmount: number;
}

export interface CollectionReport {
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

export interface CollectionSummaryReport {
  payments: Payments[];
  totalAmount: number;
}

export interface Payments {
  paymentMode: string;
  amount: number;
}
export interface DaybookSummary {
  paid: number;
  overdue: number;
  unpaid: number;
  total: number;
  customerCount: number;
  invoiceCount: number;
  unpaidInvoiceCount: number;
  unpaidCustomerCount: number;
}

export interface DueByCustomerReport {
  totalInvoices: number;
  totalAmount: number;
  totalCustomers: number;
  pageNo: number;
  pageSize: number;
  records: CustomerData[];
}

export interface CustomerData {
  inviteId: string;
  workspaceId: string;
  noOfInvoices: number;
  amount: number;
  dueDate: Date;
  customerName: string;
}

export interface CustomerLederSummary {
  totalCredit: number;
  totalDebit: number;
  totalCreditTransaction: number;
  totalDebitTransaction: number;
  records: Record[];
  totalRecords: number;
}

export interface Record {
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
