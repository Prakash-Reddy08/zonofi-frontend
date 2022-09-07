import React from 'react';

export enum PaymentStatus {
  SuccessFull = 'Successful',
  UnSucessFull = 'Failed',
  Pending = 'Pending',
  Cancelled = 'Cancelled',
  Settled = 'Settled',
  Settlment_Initiated = 'Settled',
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
  CreditNote = 'CN',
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
  creditCard = 'Credit Card',
  CreditNote = 'Credit Note',
}

export enum PaymentStatusCode {
  SuccessFull = 'P',
  UnSucessFull = 'F',
  Pending = 'C',
  Cancelled = 'N',
  Settled = 'SS',
  Settlment_Initiated = 'SSI',
}

export enum PaymentStatus {
  Paid = 'PAID',
  UnPaid = 'UNPAID',
  OverDue = 'OVER_DUE',
}

export enum PaymentSummaryStatus {
  All_Payments = 'All payments',
  OverDue = 'Over due',
  UnPaid = 'Unpaid',
  Paid = 'Paid',
  Default = '-',
}

export enum PaymentSummaryParamCode {
  All_Payments = '',
  OverDue = 'O',
  UnPaid = 'U',
  Paid = 'P',
}

export enum PaymentsDateFilterOption {
  Today = 'Today',
  Yesterday = 'Yesterday',
  This_Week = 'This Week',
  This_Month = 'This Month',
  This_Quarter = 'This Quarter',
  This_Year = 'This Year',
  Date_Range = 'Date Range',
}

export enum PaymentsMoreOptions {
  SWITCH_TO_PAY = 'Switch to Payments',
  HELP = 'Help',
  SHARE = 'Share',
  SEND_REMAINDER = 'Send Reminder',
}

export enum ColumnTypes {
  CreatedDate = 'createdDate',
  CustomerName = 'customerName',
  InvoiceNumber = 'docNumber',
}

export enum PaymentAsyncStateStatus {
  SUCCESS = 200,
  FAILURE = 400,
  ERROR = 500,
}

export interface PaymentSummaryCard {
  id: PaymentSummaryStatus;
  amount: string;
}

export interface PaymentSummaryCardGroupType {
  summaryCard: PaymentSummaryCard[];
}

export enum PaymentSortDirection {
  descending = 'DESC',
  ascending = 'ASC',
}

export enum KYCStatusEnum {
  INIT = 'INIT',
  PAN = 'PAN',
  AADHAR = 'AADHAR',
  BANK = 'BANK',
  SUBMIT = 'SUBMIT',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum KYCStepStatusEnum {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum PaymentSettleMentStatusEnum {
  PENDING = 'P',
  PENDING_FAILED = 'PF',
  SETTLED_TO_PAYOUT = 'SP',
  SETTLED_TO_PAYOUT_FAILED = 'SPF',
  SETTLED_TO_SELLER_INITIATED = 'SSI',
  SETTLED_TO_SELLER = 'SS',
  SETTLED_TO_SELLER_FAILED = 'SSF',
}
