export interface SelectedDateFilter {
  segment?: SelectedDateFilterType;
  startDate: string;
  endDate: string;
  type: string;
}

export interface SelectedPrincipal {
  customerName: string;
  id: string;
}

export interface SelectedPreferences {
  activeTab: string;
}

export enum SelectedDateFilterType {
  INVOICE = 'invoiceFilters',
  PAYMENT = 'paymentFilters',
  DAYBOOK = 'daybookFilters',
  DUE_BY_CUSTOMER = 'dueByCustomerFilters',
  DUE_BY_ROUTE = 'dueByRouteFilters',
  TEAM_MEMBER_COLLECTION = 'teamMemberCollectionFilters',
  TEAM_MEMBER_COLLECTION_SUMMARY = 'teamMemberCollectionSummaryFilters',
  HOME = 'homeFilters',
  SETTLEMENT = 'settlementFilters',
  CUSTOMER_LEDGER_SUMMARY = 'customerLedgerSummaryFilters',
  OUTSTANDING_TEAM_MEMBER_SUMMARY = 'outstandingTeamMemberSummaryFilters',
  OUTSTANDING_ROUTE_SUMMARY = 'outstandingRouteSummaryFilters',
  TEAM_MEMBER_OUTSTANDING = 'teamMemberOutstandingFilters',
}

export interface SettlementInputs {
  startDate: string;
  endDate: string;
  type?: string;
}

export interface SelectedPrincipal {
  customerName: string;
  id: string;
  inviteId: string;
  principalWorkspaceId: string;
  spaceName: string;
}

export interface PaymentPreferences {
  sellerWorkspaceId: string;
  expiry: number;
  upi: boolean;
  netBanking: boolean;
  wallet: boolean;
  creditCard: boolean;
  debitCard: boolean;
}
export interface PaymentPreferencesResponse {
  sellerWorkspaceId: string;
  expiry: number;
  upi: number;
  netBanking: number;
  wallet: number;
  creditCard: number;
  debitCard: number;
  id: string;
  createdDate: string;
  updatedDate: string;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentPreference {
  upi: boolean;
  netBanking: boolean;
  wallet: boolean;
  creditCard: boolean;
  debitCard: boolean;
}
