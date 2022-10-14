import { InvoicesEntity } from '../Invoices/interfaces';

export interface PaymentsTransactionsResponse {
  payments?: PaymentsTransactionsEntity[] | null;
  total: number;
  startRecord: number;
  endRecord: number;
  pageNo?: number;
}

export interface PaymentsTransactionsAggregatedResponse {
  successfulPaymentAmount: number;
  pendingPaymentAmount: number;
  failedPaymentAmount: number;
  currency: string;
}
export interface PaymentsTransactionsEntity {
  id: string;
  transactionId: number;
  customerName: string;
  transactionDate: string;
  amountPaid: number;
  paymentType: string;
  paymentMode: string;
  paymentRefCode: string;
  instrumentNumber: string;
  instrumentDate: string;
  bankName: string;
  narration?: string;
  inviteId: string;
  workspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  invoices?: string[];
  paymentInvoiceMap?: { invoice: InvoicesEntity; amountCleared: number }[];
  teamMemberId: string;
  channel?: string;
  cardNumber?: string;
  cardNetwork?: string;
  cardType?: string;
  upiId?: string;
  bankAccountNumber?: string;
  bankCode?: string;
  paymentId?: string;
  cardCountry: string;
  collectedBy?: string;
  paymentDate?: string;
  errorDetails?: {
    responseCode: string;
    paymentResponseMsg: string;
    paymentResponse: PaymentErrorDetails;
  };
  bankReference?: string;
  paymentSettleMent?: {
    id: string;
    settlementAmount: number;
    settlementStatus: string;
    settlementUtr: string;
  };
}

export interface PaymentsTransactionsPayloadProps {
  sellerWorkspaceId: string;
  inviteId: string;
  status: string;
  searchKey: string;
  startDate: string;
  endDate: string;
  pageNo: number;
  pageSize: number;
  payment?: PaymentsTransactionsEntity;
}

export interface PaymentsTransactionDetailPayloadProps {
  paymentId: string;
  includeSettlement?: boolean;
}

export interface PaymentsInvoicesEntity {
  id: string;
  dueDate: string;
  invoiceNumber: string;
  amount: number;
  amountPaid: number;
  amountSettled: number;
  amountPending: number;
  isSelected: boolean;
}

export interface RecordDetails {
  id?: string;
  customerName?: string;
  sellerWorkspaceId: string;
  inviteId: string;
  date: string;
  paymentMode: string;
  paymentType?: string;
  amountPaid: number;
  currencyCode: string;
  invoice: { invoiceId: string }[];
  invoicesWithDetail?: InvoicesEntity[];
  instrumentNumber?: string;
  paymentRefCode?: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber?: string;
  narration?: string;
  status?: string;
  paymentId?: string;
  teamMemberId?: string;
  automatedInvoiceClearance?: boolean;
  channel?: string;
  cardNumber?: string;
  cardNetwork?: string;
  cardType?: string;
  upiId?: string;
  bankCode?: string;
  collectedBy?: string;
  errorDetails?: {
    responseCode: string;
    paymentResponseMsg: string;
    paymentResponse: PaymentErrorDetails;
  };
  bankReference?: string;
  paymentDate?: string;
  paymentTransactionId?: string;
  paymentSettleMent?: {
    id: string;
    settlementAmount: number;
    settlementStatus: string;
    settlementUtr: string;
    transferUtr?: string;
  };
}

export interface PaymentErrorDetails {
  orderAmount?: string;
  orderId?: string;
  paymentMode?: string;
  referenceId?: string;
  signature?: string;
  txMsg?: string;
  txStatus?: string;
  txTime?: string;
}
