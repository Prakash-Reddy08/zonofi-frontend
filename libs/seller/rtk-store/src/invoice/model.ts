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

export interface CustomersEntity {
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  companyName: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  outStandingBalance: number;
  overdueAmount: number;
  lastPayment?: LastPayment | null;
  dueInvoice?: DueInvoice | null;
  lastPaidInvoice?: LastPaidInvoice | null;
}

export interface LastPayment {
  id: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  paymentDate: string;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  paymentType: string;
  paymentMode: string;
  paymentProvider?: string | null;
  proofOfPayment?: null;
  approvedBy?: null;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber?: string | null;
  instrumentDate?: string | null;
  bankName?: string | null;
  bankAccountNumber?: string | null;
  bankReference?: string | null;
  channel?: null;
  cardNumber?: null;
  cardNetwork?: null;
  cardType?: null;
  bankCode?: null;
  upiId?: string | null;
  narration?: null;
  source: string;
  teamMemberId?: string | null;
  docNumber?: string | undefined;
}

export interface LastPaidInvoice {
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
  gstin?: any;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration?: any;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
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
  gstin?: null;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
}
