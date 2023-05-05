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

export interface voucherTransactions {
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

export interface transactions {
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

export interface ChequeBookRequest {
  pageNo?: number;
  pageSize?: number;
  partyWorkspaceId: string;
  partyType?: string;
  fromDate?: string;
  toDate?: string;
  workspaceId?: string;
  filter?: any;
  searchKey?: string;
  chequeNo?: any;
}
export interface ChequeBookResponse {
  records: Record[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
}

export interface Record {
  id: string;
  paymentMode: string;
  paymentInstrumentNumber: string;
  bankName: any;
  payeeAccountNumber: any;
  paymentStatus: string;
  paymentType: string;
  amount: number;
  currency: any;
  entryDate: string;
  drawnAt: any;
  instrumentDate: any;
  clearingDate: any;
  createdDate: any;
  updatedDate: any;
  updatedBy: any;
  workspaceId: any;
  linkedWorkspacesId: string;
  inviteId: any;
  voucherTransactionsId?: string;
}

export interface SearchChequeBookRequest {
  partyWorkspaceId?: string;
  searchKey?: string;
  pageNo?: number;
  pageSize?: number;
  fromDate?: Date;
  toDate?: Date;
  partyType?: string;
  chequeNo?: any;
  workspaceId?: string;
}
export interface DownloadChequeBookResponse {
  id: string;
  queryParams: ChequeQueryParams;
  numberofRowsDownloaded: number;
  taskType: string;
  status: string;
  downloadContentType: string;
  createdDate: string;
  userId: string;
  workspaceId: string;
}

export interface ChequeQueryParams {
  downloadContentType?: string;
  partyWorkspaceId?: string;
  partyType?: string;
  fromDate?: string;
  toDate?: string;
  workspaceId?: string;
}

export interface DownloadChequeBookRequest {
  downloadContentType: string;
  partyWorkspaceId: string;
  partyType: string;
  fromDate: string;
  toDate: string;
}

export interface signedUrlChequeRequest {
  destination: string;
  workspaceId: string;
  fileName: string;
  method: string;
  contentType: string;
}

export interface signedUrlChequeResponse {
  presignedUrl: string;
}
