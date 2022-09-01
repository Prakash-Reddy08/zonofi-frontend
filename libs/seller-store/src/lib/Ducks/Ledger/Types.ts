export interface LedgerPayload {
  balance: number;
  billingDocNumber: string;
  clearingDate: string;
  clearingDocNumber: string;
  clearingTransactions: clearingTransactions[];
  createdDate: string;
  creditAmount: number;
  currencyCode: string;
  debitAmount: number;
  docNumber: string;
  docRef: string;
  id: string;
  inviteId: string;
  linkedWorkspaceId: string;
  narration: string;
  netDueDate: string;
  paymentDate: string;
  paymentInstrumentsId: string;
  postingDate: string;
  status: string;
  updatedBy: null;
  updatedDate: string;
  voucherDate: string;
  voucherRefCode: string;
  voucherType: string;
  workspaceId: string;
}

interface clearingTransactions {
  balance: number;
  billingDocNumber: string;
  clearingDate: string;
  clearingDocNumber: string;
  createdDate: string;
  creditAmount: number;
  currencyCode: string;
  debitAmount: number;
  docNumber: string;
  docRef: string;
  id: string;
  inviteId: string;
  linkedWorkspaceId: string;
  narration: string;
  netDueDate: string;
  paymentDate: string;
  paymentInstrumentsId: string;
  postingDate: string;
  status: string;
  updatedBy: null;
  updatedDate: string;
  voucherDate: string;
  voucherRefCode: string;
  voucherType: string;
  workspaceId: string;
}
