export enum Status {
  Paid = 'PAID',
  PartiallyPaid = 'PARTIALLY_PAID',
  UnPaid = 'UNPAID',
  OverDue = 'OVER_DUE',
}

export enum PaymentSummaryStatus {
  All_Payments = 'Total',
  OverDue = 'Over due',
  UnPaid = 'Unpaid',
  Paid = 'Paid',
  PartiallyPaid = 'Partially Paid',
  Default = '-',
  Pending = 'Pending',
  Cancelled = 'Cancelled',
}

export enum PaymentSummaryParamCode {
  All_Payments = '',
  OverDue = 'OD',
  UnPaid = 'UD',
  Paid = 'PD',
  PartiallyPaid = 'PP',
}

export enum PaymentInvoicesStatusParamCode {
  All_Payments = '',
  Pending = 'P',
  PartiallyPaid = 'PP',
  Paid = 'PD',
  Cancelled = 'C',
  OverDue = 'OD',
  UnPaid = 'UD',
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

export enum MoreOptions {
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

export enum AsyncStateStatus {
  SUCCESS = 200,
  FAILURE = 400,
  ERROR = 500,
}

export interface SummaryCard {
  id: PaymentSummaryStatus;
  amount: string;
}

export interface SummaryCardGroupType {
  summaryCard: SummaryCard[];
}

export enum SortDirection {
  descending = 'DESC',
  ascending = 'ASC',
}
