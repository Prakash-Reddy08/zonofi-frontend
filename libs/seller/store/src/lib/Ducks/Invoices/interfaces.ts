export interface PaymentInvoices {
  invoices?: InvoicesEntity[] | null;
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
  pageNo: number;
}
export interface InvoicesEntity {
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  invoiceAmount: number;
  irn: string;
  customerName: string;
  customerPhoneNumber?: string;
  docType: string;
  docNumber: string;
  invoiceStatus: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
  eInvoice?: null[] | null;
  payments?: any[];
  isSelected?: boolean;
  paidAmount?: number;
  dueDate: string;
  pendingAmount?: string;
  amountCleared?: number;
  status: string;
  outStandingAmount?: 0;
}

export interface PaymentInvoicesPayloadProps {
  workspaceId: string;
  inviteId?: string;
  sortBy: string;
  sortDirection: string;
  startDate?: string;
  endDate?: string;
  customerName?: string;
  status?: string[];
  invoiceStatus?: string;
  pageSize: number;
  pageNo: number;
  docNumber?: string;
  invoiceDate?: string;
  createdDate?: string;
  searchKey?: string;
  isNoNeedToDispatch?: boolean;
  customerCode?: string[];
  customerIds?: string[];
  customerGroupId?: string[];
  pendingAmount?: string;
  pendingAmountOperation?: string;
}

export interface PaymentInvoiceByIdPayloadProps {
  invoiceId: string;
  includePayment: boolean;
}

export interface AggregationResultPayloadProps {
  workspaceId: string;
  startDate: string;
  endDate: string;

  // docNumber: string,
}

export interface AggregationResultResponse {
  paid: number;
  overdue: number;
  unpaid: number;
  total: number;
}

export interface BillDetail {
  customer: {
    name: string;
    phoneNumber: string;
  };
  seller: {
    name: string;
    phoneNumber: string;
  };
}

export interface IDsRequest {
  startDueDate: string;
  endDueDate: string;
  customerGroupId: string[];
}

export interface IDsResponse {
  invoices: string[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface SmsRequest {
  invoices: Invoice[];
  communicationType: string;
  communicationEvent: string;
}

export interface Invoice {
  invoiceId: string;
  inviteId: string;
}

export interface SmsResponse {
  success: boolean;
}

export interface SmartFilterrequest {
  invoices: Invoice[];
  communicationType: string;
  communicationEvent: string;
}

export interface Invoice {
  invoiceId: string;
  inviteId: string;
}

export interface SmartFilterResponse {
  totalInvoiceAmount: number;
  totalPaidAmount: number;
  pendingAmount: number;
  invoices: InvoiceResponse[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface InvoiceResponse {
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
