export interface ReceivePayment {
  id: string;
  createdDate: string;
  updatedDate: string;
  receivedDate: string;
  sellerWorkspaceId: string;
  cashierTeamMemberId: string;
  collectionAgentTeamMemberId: string;
  totalAmountReceived: number;
  totalAmountByCash: number;
  totalAmountByCheque: number;
  totalAmountByUPI: number;
  createdAt: string;
  updatedAt: string;
  narration: string;
  cashierTeamMemberName: string;
  collectionAgentTeamMemberName: string;
  noOfPayments: number;
}

export interface ReceivePaymentsSummary {
  totalAmountReceived: number;
  totalNoOfPayments: number;
  totalAmountByCash: number;
  totalAmountByCheque: number;
  totalAmountByUPI: number;
}

export interface ReceivePaymentsResponse {
  records?: ReceivePayment[];
  summary?: ReceivePaymentsSummary;
}

export interface TeamMemberPaymentTransactions {
  payments?: TeamMemberPaymentsTransactionsEntity[] | null;
  total?: number;
  startRecord?: number;
  endRecord?: number;
  pageNo?: number;
}

export interface TeamMemberPaymentsTransactionsEntity {
  id: string;
  amountPaid?: number;
  narration: string;
  invoices?: InvoicesRecords[];
  paymentDate: string;
  amount?: number;
  paymentMode: string;
  paymentRefCode: string;
  customerName: string;
  invoiceNumber?: string[];
  noOfInvoices?: number;
  isSelected?: boolean;
}

export interface InvoicesRecords {
  id: string;
  docNumber?: string;
}

export interface SelectedTeamMemberForReceivePayments {
  teamMemberId: string;
  teamMemberName: string;
  selectedReceiveDate: string;
  cashierId: string;
  cashierName: string;
}

export interface EditedDetails {
  sellerWorkspaceId: string;
  cashierTeamMemberId: string;
  paymentTransactionsNarration: PaymentTransactionsNarration[];
  totalReceivingAmount: number;
  totalAmountByCash: number;
  totalAmountByCheque: number;
  totalAmountByUPI: number;
  narration: string;
  paymentReceivedId?: string;
  collectionAgentTeamMemberId?: string;
}

export interface PaymentTransactionsNarration {
  paymentTransactionId: string;
  narration: string;
}

export interface PaymentsAggrigatedResponse {
  successfulPaymentAmount: number;
  PaymentAmountByOthers: number;
  PaymentAmountByCash: number;
  PaymentAmountByCheque: number;
}

export interface ReceivedPaymentsDetailsResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  receivedDate: string;
  sellerWorkspaceId: string;
  cashierTeamMemberId: string;
  collectionAgentTeamMemberId: string;
  totalAmountReceived: number;
  totalAmountByCash: number;
  totalAmountByCheque: number;
  totalAmountByOthers: number;
  createdAt: string;
  updatedAt: string;
  narration: string;
  cashierTeamMemberName: string;
  collectionAgentTeamMemberName: string;
  payments?: ReceivedPaymentDetailsRecords[];
}

export interface ReceivedPaymentDetailsRecords {
  id: string;
  amountPaid?: number;
  narration: string;
  invoices?: InvoicesRecords[];
  paymentDate: string;
  amount?: number;
  paymentMode: string;
  paymentRefCode: string;
  customerName: string;
  invoiceNumber?: string[];
  noOfInvoices?: number;
  isSelected?: boolean;
}

export interface ReceivedPaymentsFilterInputs {
  collectionAgentTeamMemberId?: string[];
  totalAmountReceived?: number;
  totalAmountReceivedOperation?: string;
}

export interface ReceivedSummary {
  totalAmountReceived: number;
  totalAmountByCash: number;
  totalAmountByCheque: number;
  totalAmountByOthers: number;
  narration?: string;
  collectionAgentTeamMemberId?: string;
  collectionAgentTeamMemberName?: string;
  receivedDate?: string;
  cashierTeamMemberId?: string;
  cashierTeamMemberName?: string;
}

export interface ReceivedPayments {
  id: string;
  amountPaid?: number;
  narration: string;
  invoices?: InvoicesRecords[];
  paymentDate: string;
  amount?: number;
  paymentMode: string;
  paymentRefCode: string;
  customerName: string;
  invoiceNumber?: string;
  noOfInvoices?: number;
  isSelected?: boolean;
}

export interface ReceivedPaymentsDetails {
  summary: ReceivedSummary;
  payments: ReceivedPayments[];
}
