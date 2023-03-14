export interface SelectedDateFilter {
  segment: SelectedDateFilterType;
  startDate: string;
  endDate: string;
  type: FilterType;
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
  CUSTOMER_LEDGER_SUMMARYY = 'customerLedgerSummaryDateFilters',
  OUTSTANDING_TEAM_MEMBER_SUMMARY = 'outstandingTeamMemberSummaryFilters',
  OUTSTANDING_ROUTE_SUMMARY = 'outstandingRouteSummaryFilters',
  TEAM_MEMBER_OUTSTANDING = 'teamMemberOutstandingFilters',
  RECEIVE_PAYMENTS = 'receivePaymentsFilters',
}

export enum FilterType {
  TODAY = 'Today',
  YESTERDAY = 'Yesterday',
  THIS_WEEK = 'This Week',
  THIS_MONTH = 'This Month',
  THIS_QUARTER = 'This Quarter',
  THIS_FINANCIAL_YEAR = 'This Year',
  SELECT_DATE_RANGE = 'Date Range',
  SELECT_DATE = 'Select Date',
}
