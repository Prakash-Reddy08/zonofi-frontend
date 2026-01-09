import { Customer } from '../invoice';

export interface CustomerLedgerSummaryRequest {
  sellerWorkspaceId: string;
  inviteId: string;
  includeLastPayment?: boolean;
  startDate: string;
  endDate: string;
  pageNo?: number;
  pageSize?: number;
  includeDueInvoice?: boolean;
  includeOpeningBalance?: boolean;
}

export interface CustomerLedgerSummaryResponse {
  customers: Customer[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface CustomerLedgerRequest {
  sellerWorkspaceId: string;
  inviteId: string;
  startDate: string;
  endDate: string;
  pageNo?: number;
  pageSize?: number;
  searchKey?: string;
  sortBy?: string;
  filter?: any;
  sortDirection?: string;
  divisionId?: string;
}

export interface CustomerDivisionCreditLimitRequest {
  sellerWorkspaceId: string;
  inviteId: string;
  divisionIds: string[];
}

interface CreditLimitData {
  id: string;
  createdDate: string;
  updatedDate: string;
  inviteId: string;
  workspaceId: string;
  divisionId: string;
  creditLimit: number;
  creditPeriod: number;
}

export interface CustomerDivisionCreditLimitResponse {
  creditLimitData: CreditLimitData[];
  statusCode: number;
  responseStatus: string;
}

interface DivisionData {
  divisionId: string;
  divisionName: string;
}

export interface CustomerLedgerResponse {
  partyAccountBook: PartyAccountBook[];
  totalPartyAccountBook: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
  divisionData: DivisionData[];
  creditLimit: number;
  transactionTypes: string[];
  erpTransactionTypes?: { type: string; name: string }[];
}

export interface PartyAccountBook {
  id: string;
  transactionDate: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  docNumber: string;
  narration: string;
  creditAmount: number;
  debitAmount: number;
  balance: number;
  transactionType: string;
  erpTransactionType?: string;
  paymentId?: string;
  divisionName?: string;
  chequeNumber?: string;
  clearingDate?: string;
  isProvisional?: boolean;
  type?: string;
  month?: string;
  transactionTypeName?: string;
}

export interface Ledger {
  clients: LedgerSection[];
  principals: LedgerSection[];
}

export interface LedgerSection {
  id: string;
  invitedWorkspaceId: string;
  customerName: string;
  workspaceId: string;
}

export interface LedgerRequest {
  partyWorkspaceId: string;
  pageNo?: number;
  pageSize?: number;
  paginate?: boolean;
  fromDate: string;
  toDate: string;
  searchKey?: string;
  filter?: string;
}

export interface LedgerTransactions {
  voucherTypes: VoucherType[];
  records: LedgerRecord[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
}
export interface LedgerRecord {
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
  clearingDate: string | null;
  createdDate: string;
  updatedDate: string;
  balance: number | null;
  updatedBy: null;
  currencyCode: string;
  paymentInstrumentsId: null;
  workspaceId: string;
  inviteId: null | string;
  linkedWorkspaceId: string;
  runningTotal: string;
  title?: string;
}
export interface VoucherType {
  voucherType: string;
  value: string;
}

export interface LedgerSummary {
  SI: number;
  PI: number;
  PD: number;
  PR: number;
  CN: number;
  DN: number;
}

export interface LedgerDownloadResponse {
  id: string;
  queryParams: QueryParams;
  numberofRowsDownloaded: number;
  taskType: string;
  status: string;
  downloadContentType: string;
  createdDate: string;
  userId: string;
  workspaceId: string;
}
export interface QueryParams {
  workspaceId: string;
  partyWorkspaceId: string;
  fromDate: string;
  toDate: string;
  downloadContentType: string;
}

export interface LedgerDownloadRequest {
  downloadContentType: string;
  partyWorkspaceId: string;
  fromDate: string;
  toDate: string;
  workspaceId: string;
}

export interface signedUrlRequest {
  destination: string;
  workspaceId: string;
  fileName: string;
  method: string;
  contentType: string;
}
export interface signedUrlResponse {
  presignedUrl: string;
}

export interface PartyAccountLedgerDetailsRequest {
  partyWorkspaceId: string;
  fromDate: string;
  toDate: string;
}

export interface PartyAccountLedgerDetailsResponse {
  openingBalance: number;
  openingBalanceType: string;
  closingBalance: number;
  closingBalanceType: string;
  creditAmount: number;
  debitAmount: number;
  creationDate?: string;
}

export interface LatestClaimDetailsRequest {
  sellerWorkspaceId: string;
  customerId: string;
  requestedTotalItems: number;
}

export interface LatestClaimDetailsDataResponse {
  id: string;
  documentDate: string;
  customerId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  claimMonth: string;
  claimYear: string;
  claimCode: string;
  claimSubmissionDate?: null;
  claimLockTime: string;
  claimedAmount: number;
  approvedAmount?: null;
  taxAmount: number;
  invoiceRefNumber?: null;
  invoiceDate?: null;
  creditNoteNumber?: null;
  creditNoteDate?: null;
  creditNoteAmount?: null;
  ABIApprovalDate?: null;
  validatedDate?: null;
  irn?: null;
  activitiesCount: ActivitiesCount;
  remarks?: null[] | null;
}
export interface ActivitiesCount {
  totalActivities: number;
  teamActivities: number;
  claimedActivities: number;
}

export interface GetLedgerTrailBalanceSummaryRequest {
  inviteId: string;
  startDate: string;
  endDate: string;
  sellerWorkspaceId: string;
}

export interface GetLedgerTrailBalanceSummaryResponse {
  closingBalance: number;
  netBalance: number;
  openingBalance: number;
}

export enum DocumentTypeKey {
  INV = 'INV',
  PYMNT = 'PYMNT',
  DN = 'DN',
  CN = 'CN',
  OB = 'OB',
  SPMNT = 'SPMNT',
  PINV = 'PINV',
  JCR = 'JCR',
  JDR = 'JDR',
}

export const DocumentTypeDisplay: Record<DocumentTypeKey, string> = {
  [DocumentTypeKey.INV]: 'Invoice',
  [DocumentTypeKey.PYMNT]: 'Payment',
  [DocumentTypeKey.DN]: 'Debit Note',
  [DocumentTypeKey.CN]: 'Credit Note',
  [DocumentTypeKey.OB]: 'Opening Balance',
  [DocumentTypeKey.SPMNT]: 'Seller Payment',
  [DocumentTypeKey.PINV]: 'Purchase Invoice',
  [DocumentTypeKey.JCR]: 'Journal Credit',
  [DocumentTypeKey.JDR]: 'Journal Debit',
};
