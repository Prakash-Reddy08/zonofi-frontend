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
