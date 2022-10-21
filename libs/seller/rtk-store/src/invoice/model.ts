export interface InvoiceBysellerRequest {
  sellerWorkspaceId?: string;
  buyerWorkspaceId?: string;
  inviteId?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  startDate?: string;
  endDate?: string;
  invoiceStatus?: string;
}

export interface ListInvoices {
  invoices: Invoice[];
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
}

export interface Invoice {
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
  docNumber: string;
  status: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
  invoiceStatus: string;
  paymentDate?: string;
}

export interface AccountDetailsResponse {
  virtualVpaId: string;
  vAccountId: string;
  inviteId: string;
  upi: string;
  accountNumber: string;
  ifsc: string;
  qrCode: string;
  statusCode: number;
  responseStatus: string;
}
export interface AccountDetailsRequest {
  inviteId: string;
}
export interface AccountDetails {
  virtualVpaId: '';
  vAccountId: '';
  accountNumber: '';
  ifsc: '';
  qrCode: '';
}

export interface CustomerDetailsRequest {
  sellerWorkspaceId: string;
  includeDueInvoice?: boolean;
  includeInvoiceDetails?: boolean;
  status?: string;
  inviteId: string;
}
export interface CustomerDetailsResponse {
  customers: Customer[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface Customer {
  sellerWorkspaceId: string;
  inviteId: string;
  companyName: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  outStandingBalance: number;
  overdueAmount: number;
  totalDebit: number;
  totalCredit: number;
  lastPayment: any;
  dueInvoice?: DueInvoice;
  openingBalance: any;
  closingBalance: number;
  lastPaidInvoice: any;
  invoiceAmount: number;
  totalInvoices: number;
}

export interface DueInvoice {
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
}
