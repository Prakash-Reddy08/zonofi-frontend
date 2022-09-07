export enum InvoiceStatus {
  Paid = 'PAID',
  PartiallyPaid = 'PARTIALLY_PAID',
  UnPaid = 'UNPAID',
  OverDue = 'OVER_DUE',
}

export enum InvoicePaymentSummaryStatus {
  All_Payments = 'Total',
  OverDue = 'Over due',
  UnPaid = 'Unpaid',
  Paid = 'Paid',
  PartiallyPaid = 'Partially Paid',
  Default = '-',
  Pending = 'Pending',
  Cancelled = 'Cancelled',
}

export enum InvoicePaymentSummaryParamCode {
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

export enum InvoicesDateFilterOption {
  Today = 'Today',
  Yesterday = 'Yesterday',
  This_Week = 'This Week',
  This_Month = 'This Month',
  This_Quarter = 'This Quarter',
  This_Year = 'This Year',
  Date_Range = 'Date Range',
}

export enum InvoicesMoreOptionArray1Enum {
  SWITCH_TO_PAY = 'Switch to Payments',
  HELP = 'Help',
  SHARE = 'Share',
  SEND_REMAINDER = 'Send Reminder',
}

export enum InvoiceColumnTypes {
  CreatedDate = 'createdDate',
  CustomerName = 'customerName',
  InvoiceNumber = 'docNumber',
}

export enum InvoiceAsyncStateStatus {
  SUCCESS = 200,
  FAILURE = 400,
  ERROR = 500,
}

export interface InvoiceSummaryCard {
  id: InvoicePaymentSummaryStatus;
  amount: string;
}

export interface InvoiceSummaryCardGroupType {
  summaryCard: InvoiceSummaryCard[];
}

export enum InvoiceSortDirection {
  descending = 'DESC',
  ascending = 'ASC',
}
