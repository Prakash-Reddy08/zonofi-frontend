export interface ChequeBookPayload {
  amount: number;
  bankName: string;
  clearingDate: string;
  createdDate: string;
  currency: string;
  drawnAt: string;
  entryDate: string;
  id: string;
  instrumentDate: string;
  inviteId: string;
  linkedWorkspacesId: string;
  payeeAccountNumber: number;
  paymentInstrumentNumber: string;
  paymentMode: string;
  paymentStatus: string;
  paymentType: string;
  updatedBy: string;
  updatedDate: string;
  voucherTransactions: voucherTransactions[];
  voucherTransactionsId: string;
  workspaceId: string;
}

interface voucherTransactions {
  balance: number;
  billingDocNumber: string;
  clearingDate: string;
  clearingDocNumber: string;
  clearingTransactions: transactions[];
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
  updatedBy: string;
  updatedDate: string;
  voucherDate: string;
  voucherRefCode: string;
  voucherType: string;
  workspaceId: string;
}

interface transactions {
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
  updatedBy: string;
  updatedDate: string;
  voucherDate: string;
  voucherRefCode: string;
  voucherType: string;
  workspaceId: string;
}
