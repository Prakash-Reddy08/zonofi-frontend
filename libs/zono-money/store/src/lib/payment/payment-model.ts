export interface PaymentsRequest {
  endDate?: string;
  startDate?: string;
  pageNo?: number;
  pageSize?: number;
  sellerWorkspaceId: string;
  includeSettlement?: boolean;
  inviteIds?: string;
  searchKey?: string;
  docType?: string;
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
  paymentRequestId: any;
  customerName: string;
  customerCode: string;
  paymentDate: string;
  paymentRefCode: string;
  amountPaid: number;
  paymentType: string;
  paymentMode: string;
  upiId: string;
  inviteId: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  status: string;
  subStatus: any;
  createdDate: string;
  updatedDate: string;
  currencyCode: string;
  instrumentNumber?: string;
  instrumentDate: any;
  bankName: string;
  bankAccountNumber: string;
  bankReference?: string;
  referenceTransactionNumber: any;
  narration: string;
  teamMemberId: any;
  teamMemberName: string;
  source: string;
  invoices: any[];
  doctype: string;
}

export interface PaymentFilterRequest {
  sellerWorkspaceId: string;
  startDate?: string;
  endDate?: string;
}

export interface PaymentFilterResponse {
  status: string[];
  docType: string[];
  paymentMode: string[];
  statusCode: number;
  responseStatus: string;
}
