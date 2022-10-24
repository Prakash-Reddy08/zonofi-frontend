export interface CreatePaymentResponse {
  paymentLink: string;
  orderToken: string;
  paymentRequestId: string;
  currencyCode: string;
  statusCode: number;
  responseStatus: string;
  qrImage?: string;
}

export interface CreatePaymentRequest {
  sellerWorkspaceId?: string;
  buyerWorkspaceId?: string;
  inviteId?: string;
  amountPaid: number;
  currencyCode: string;
  paymentProvider?: string;
  generateQr?: boolean;
  env?: string;
  virtualVpaId?: string;
  docNumberToClear?: string[];
  paymentDate?: string;
  teamMemberId?: string;
}

export interface PaymentLinkResponse {
  id: string;
  inviteId: string;
  sellerWorkspaceId: string;
  linkURL: string;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentsRequest {
  status?: string;
  endDate?: string;
  startDate?: string;
  pageNo?: number;
  pageSize?: number;
  sellerWorkspaceId: string;
  includeSettlement?: boolean;
}
export interface PaymentsResponse {
  payments: Payment[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface Payment {
  id: string;
  paymentRequestId?: string;
  customerName: string;
  customerCode: string;
  paymentDate: string;
  paymentRefCode: string;
  amountPaid: number;
  paymentType: string;
  paymentMode: string;
  upiId: any;
  inviteId: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId?: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  currencyCode: string;
  instrumentNumber?: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber?: string;
  narration?: string;
  teamMemberId?: string;
  teamMemberName: string;
  source: string;
  invoices: Invoices[];
}

export interface Invoices {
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
  amountCleared: number;
}
