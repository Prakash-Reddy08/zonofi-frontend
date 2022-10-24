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

export interface CustomerInvoicesRequest {
  sellerWorkspaceId: string;
  includeDueInvoice?: boolean;
  includeInvoiceDetails?: boolean;
  status?: string;
  inviteId?: string;
  includeLastPayment?: boolean;
  startDate?: string;
  endDate?: string;
  pageNo?: number;
  pageSize?: number;
}
export interface CustomerInvoicesResponse {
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
  lastPayment?: LastPayment;
  dueInvoice?: DueInvoice;
  openingBalance: number | null;
  closingBalance: number;
  lastPaidInvoice: any;
  invoiceAmount: number;
  totalInvoices: number;
}

export interface LastPayment {
  id: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId?: string;
  inviteId: string;
  paymentDate: string;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  subStatus: any;
  paymentType: string;
  paymentMode: string;
  paymentProvider?: string;
  proofOfPayment: any;
  approvedBy: any;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber?: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber?: string;
  bankReference?: string;
  channel: any;
  cardNumber: any;
  cardNetwork: any;
  cardType: any;
  bankCode: any;
  upiId?: string;
  narration?: string;
  source: string;
  teamMemberId?: string;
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
