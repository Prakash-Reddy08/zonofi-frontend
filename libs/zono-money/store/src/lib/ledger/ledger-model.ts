export interface CustomerLedgerResponse {
  partyAccountBook: PartyAccountBook[];
  totalPartyAccountBook: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
  divisionData: DivisionData[];
  creditLimit: number;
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
  paymentId?: string;
  divisionName?: string;
  chequeNumber?: string;
  clearingDate?: string;
  isProvisional?: boolean;
  type?: string;
  month?: string;
}

interface DivisionData {
  divisionId: string;
  divisionName: string;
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

export interface GetLedgerTrailBalanceSummaryRequest {
  inviteId: string;
  startDate: string;
  endDate: string;
  sellerWorkspaceId: string;
}

export interface GetLedgerTrailBalanceSummaryResponse {
  closingBalance: number | string;
  netBalance: number;
  openingBalance: number;
}
