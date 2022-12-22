export enum SummaryStatus {
  All_Payments = 'Total',
  OverDue = 'Over due',
  UnPaid = 'Unpaid',
  Paid = 'Paid',
  PartiallyPaid = 'Partially Paid',
  Default = '-',
}

export enum DateFilterOption {
  Today = 'Today',
  Yesterday = 'Yesterday',
  This_Week = 'This Week',
  This_Month = 'This Month',
  This_Quarter = 'This Quarter',
  This_Year = 'This Year',
  Date_Range = 'Date Range',
}

export enum DashboardPaymentModeCode {
  OfflineCash = 'CASH',
  OfflineCheque = 'CHQ',
  Online = 'ONLINE',
  offlineDD = 'DD',
  OfflineBankTransfer = 'BNTR',
  UPI = 'UPI',
  Wallet = 'WALLET',
  NetBanking = 'NET_BANKING',
  Card = 'CARD',
  creditCard = 'CREDIT_CARD',
  CreditNote = 'CN',
}

export enum DashboardPaymentMode {
  OfflineCash = 'Cash',
  OfflineCheque = 'Cheque',
  Online = 'Online',
  offlineDD = 'Demand Draft',
  OfflineBankTransfer = 'Bank Transfer',
  UPI = 'UPI',
  Wallet = 'Wallet',
  NetBanking = 'Net Banking',
  Card = 'Card',
  creditCard = 'Credit Card',
  CreditNote= 'Credit Note'
}

export enum DashboardInvoiceAgingCode {
  NO_DUE = 'ND',
  ZERO_TO_FIFTEEN = 'ZTF',
  FIFTEEN_TO_THIRTY = 'FTT',
  GREATER_THAN_THIRTY = 'GTT',
}

export enum DashboardInvoiceAging {
  NO_DUE = 'Not Due',
  ZERO_TO_FIFTEEN = '0-15 Days',
  FIFTEEN_TO_THIRTY = '15-30 Days',
  GREATER_THAN_THIRTY = '> 30 Days',
}

export enum AsyncStateStatus {
  SUCCESS = 200,
  FAILURE = 400,
  ERROR = 500,
}

export interface SummaryCardType {
  id: SummaryStatus;
  amount: string;
}

export interface SummaryCardGroupType {
  summaryCard: SummaryCardType[];
}
