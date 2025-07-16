export enum HomeDayFilterOption {
  Today = 'Today',
  Yesterday = 'Yesterday',
  Select_Date = 'Select Date',
}

export enum HomeDateFilterOption {
  Today = 'Today',
  Yesterday = 'Yesterday',
  This_Week = 'This Week',
  This_Month = 'This Month',
  This_Quarter = 'This Quarter',
  This_Year = 'This Year',
  Date_Range = 'Date Range',
}

export enum HomePaymentMode {
  CHEQUE = 'CHQ',
  DEMAND_DRAFT = 'DD',
  BANK_TRANSFER = 'BNTR',
  ONLINE = 'ONLINE',
  CASH = 'CASH',
  UPI = 'UPI',
  WALLET = 'WALLET',
  NET_BANKING = 'NET_BANKING',
  CREDIT_CARD = 'CREDIT_CARD',
  CREDIT_NOTE = 'CN',
}
export enum ClaimsVariants {
  INITIATED = 'initiated',
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  ABI_APPROVED = 'abi-approved',
  EINVOICE_GENERATED = 'einvoice-generated',
  ABI_REJECTED = 'abi-rejected',
  FT_APPROVED = 'ft-approved',
  FT_REJECTED = 'ft-rejected',
  CREDIT_NOTE_GEN = 'credit-note-generated',
  RE_FINAILIZED = 're-submitted',
}

export enum ClaimStatus {
  INITIATED = 'INIT',
  DRAFT = 'DFT',
  SUBMITTED = 'FNZ',
  ABI_APPROVED = 'AA',
  ABI_REJECTED = 'AR',
  FT_REJECTED = 'VTR',
  FT_APPROVED = 'VTA',
  CREDIT_NOTE_GEN = 'CNI',
  RE_FINAILIZED = 'RFNZ',
  SubmittedByCustomer = 'SubmittedByCustomer',
}

export enum OrderVariants {
  ACTIVE = 'active',
  CANCEL = 'cancel',
  MODIFIED = 'modified',
  CONFIRMED = 'confirmed',
  DRAFT = 'draft',
  BILLED = 'billed',
  WAITING = 'waiting',
  SUBMITTED = 'Submitted',
  APPROVED = 'Acknowledged',
}
export enum OrderStatus {
  CREATED = 'Created',
  ADDING_ITEMS = 'AddingItems',
  ARRANGING_PAYMENT = 'ArrangingPayment',
  PAYMENT_AUTHORIZED = 'PaymentAuthorized',
  PAYMENT_SETTLED = 'PaymentSettled',
  PARTIALLY_SHIPPED = 'PartiallyShipped',
  SHIPPED = 'Shipped',
  PARTIALLY_DELIVERED = 'PartiallyDelivered',
  MODIFYING = 'Modifying',
  ARRANGING_ADDITIONAL_PAYMENT = 'ArrangingAdditionalPayment',
  CANCELLED = 'Cancelled',
  CONFIRMED = 'Confirmed',
  BILLED = 'Billed',
  WAITING_FOR_CONFIRMATION = 'WaitingForCNF',
  SUBMITTED_BY_SALES = 'SubmittedBySales',
  APPROVED = 'Approved',
  SUBMITTED_BY_CUSTOMER = 'SubmittedByCustomer',
}

export enum InvoiceAgingCode {
  NO_DUE = 'ND',
  ZERO_TO_FIFTEEN = 'ZTF',
  FIFTEEN_TO_THIRTY = 'FTT',
  GREATER_THAN_THIRTY = 'GTT',
}

export enum InvoiceAging {
  NO_DUE = 'Not Due',
  ZERO_TO_FIFTEEN = '0-15 Days',
  FIFTEEN_TO_THIRTY = '15-30 Days',
  GREATER_THAN_THIRTY = '> 30 Days',
}

export enum OrderGenerationTypeEnum {
  REALTIME = 'REALTIME',
  SCHEDULED = 'SCHEDULED',
}
