
export enum DateFilterOption {
  Today = 'Today',
  Yesterday = 'Yesterday',
  This_Week = 'This Week',
  This_Month = 'This Month',
  This_Quarter = 'This Quarter',
  This_Year = 'This Year',
  Date_Range = 'Date Range',
}

export enum DayFilterOption {
  Today = 'Today',
  Yesterday = 'Yesterday',
  Select_Date = 'Select Date',
}

export enum PaymentModeCode {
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
}

export enum PaymentMode {
  OfflineCash = 'Cash',
  OfflineCheque = 'Cheque',
  Online = 'Online',
  offlineDD = 'Demand Draft',
  OfflineBankTransfer = 'Bank Transfer',
  UPI = 'UPI',
  Wallet = 'Wallet',
  NetBanking = 'Net Banking',
  Card = 'Card',
  creditCard = 'Credit Card'
}

export enum AsyncStateStatus {
  SUCCESS = 200,
  FAILURE = 400,
  ERROR = 500,
}