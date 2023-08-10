export interface ChequeReportDetails {
  id: string;
  paymentMode: string;
  paymentInstrumentNumber: string;
  bankName?: null;
  payeeAccountNumber?: null;
  paymentStatus: string;
  paymentType: string;
  amount: number;
  currency?: null;
  entryDate: string;
  drawnAt?: null;
  instrumentDate?: null;
  clearingDate: string;
  createdDate: string;
  updatedDate: string;
  updatedBy?: null;
  workspaceId: string;
  linkedWorkspacesId: string;
  inviteId?: string | null;
  voucherTransactionsId: string;
  voucherTransactions?: VoucherTransactionsEntity[] | null;
  postingDate: string;
}
export interface VoucherTransactionsEntity {
  id: string;
  status: string;
  voucherType: string;
  docNumber: string;
  voucherRefCode: string;
  billingDocNumber: string;
  clearingDocNumber: string;
  docRef: string;
  narration: string;
  voucherDate: string;
  creditAmount: number;
  debitAmount: number;
  postingDate: string;
  netDueDate: string;
  paymentDate: string;
  balance: number;
  currencyCode: string;
  paymentInstrumentsId: string;
  linkedWorkspaceId: string;
  clearingTransactions?: ClearingTransactionsEntity[] | null;
}
export interface ClearingTransactionsEntity {
  id: string;
  status: string;
  voucherType: string;
  docNumber: string;
  voucherRefCode: string;
  billingDocNumber: string;
  clearingDocNumber: string;
  docRef: string;
  narration: string;
  voucherDate: string;
  creditAmount: number;
  debitAmount: number;
  postingDate: string;
  netDueDate: string;
  paymentDate: string;
  clearingDate?: string | null;
  createdDate: string;
  updatedDate: string;
  balance: number;
  updatedBy?: null;
  currencyCode: string;
  paymentInstrumentsId?: null;
  workspaceId: string;
  inviteId?: string | null;
}

export const voucherTypes = [
  { name: 'Sale Invoice', type: 'SI' },
  { name: 'Purchase Invoice', type: 'PI' },
  { name: 'Payment Recieved', type: 'PR' },
  { name: 'Payment Done', type: 'PD' },
  { name: 'Credit Note', type: 'CN' },
  { name: 'Debit Note', type: 'DN' },
  { name: 'Part Payment Credit', type: 'PPC' },
  { name: 'Part Payment due Debit', type: 'PPD' },
  { name: 'Payment Due', type: 'DP' },
  { name: 'Awaiting Payment', type: 'AP' },
];

export const statusType = [
  { name: 'Active', type: 'A' },
  { name: 'Banked', type: 'B' },
  { name: 'Voided', type: 'V' },
  { name: 'Bounced', type: 'BD' },
];