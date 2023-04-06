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
  RECEIVE_PAYMENTS = 'receivePaymentsFilters',
  SALES_INVOICE = 'salesInvoiceFilters',
}

export interface SettlementInputs {
  startDate: string;
  endDate: string;
  type?: string;
}

export interface SelectedPrincipal {
  customerName: string;
  id: string;
  inviteId?: string;
  principalWorkspaceId?: string;
  spaceName?: string;
  workspaceId: string;
  referenceNumber?: number;
}

export interface PaymentPreferences {
  sellerWorkspaceId?: string;
  expiry?: number;
  upi: boolean;
  netBanking: boolean;
  wallet: boolean;
  creditCard: boolean;
  debitCard: boolean;
}
export interface PaymentPreferencesResponse {
  linkSetting: PaymentPreferences;
  statusCode: number;
  responseStatus: string;
  message?: string;
}
export interface Toast {
  canDisplay: boolean;
  title: string;
  message: string;
  colorCode: string;
}

export interface BankDetails {
  bankAccounts: BankAccounts[];
  statusCode: number;
  responseStatus: string;
}

export interface BankAccounts {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  accountNumber: string;
  accountHolderName: string;
  IFSCCode: string;
  bankName: string;
  bankCity: string;
  bankStateCode: string;
  bankCountryCode: string;
  utr: string;
  branch: string;
  micr: string;
  accessType: string;
  upiId: string;
  isUsedForSettlement: boolean;
  isUsedForCashBack: boolean;
  status: string;
}

export interface CustomerBankDetails {
  accountNumber: string;
  accountHolderName: string;
  IFSCCode: string;
  bankName: string;
}
export interface urlRetryCount{
  url : string,
  retry : number,
  firstErrorTime : number,
}