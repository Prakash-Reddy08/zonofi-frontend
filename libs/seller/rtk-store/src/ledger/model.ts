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
}

export interface CustomerLedgerResponse {
  partyAccountBook: PartyAccountBook[];
  totalPartyAccountBook: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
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
