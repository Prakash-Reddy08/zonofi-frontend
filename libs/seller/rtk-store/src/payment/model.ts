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
  invoices: Invoice[];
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

export interface RecordPaymentRequest {
  sellerWorkspaceId: string;
  inviteId: string;
  amountPaid: number;
  currencyCode: string;
  automatedInvoiceClearance: boolean;
  invoice: Invoice[];
  paymentMode: string;
  paymentRefCode?: string;
  paymentDate: string;
  instrumentNumber?: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber?: string;
  bankReference?: string;
  narration?: string;
  source?: string;
  teamMemberId: string;
}
export interface RecordPaymentResponse {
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
  paymentProvider: string;
  proofOfPayment: string;
  approvedBy: string;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber: string;
  instrumentDate: string;
  bankName: string;
  bankAccountNumber: string;
  bankReference: string;
  channel: string;
  cardNumber: string;
  cardNetwork: string;
  cardType: string;
  bankCode: string;
  upiId: string;
  narration: string;
  source: string;
  teamMemberId: string;
  invoices: Invoice[];
  statusCode: number;
  responseStatus: string;
}
