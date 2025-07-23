export enum SortDirection {
  ASCENDING = 'ASC',
  DESCENDING = 'DESC',
}

export enum OrderStatusEnum {
  ADDING_ITEMS = 'AddingItems',
  SUBMITTED_BY_CUSTOMER = 'SubmittedByCustomer',
  APPROVED = 'Approved',
  CANCELLED = 'Cancelled',
}

export enum DividerColorVariant {
  DEFAULT = 'default',
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
}

export enum CatalogueView {
  ListWithImagesView = 'ListWithImagesView',
  ThumbnailView = 'ThumbnailView',
  ListView = 'ListView',
}

export enum OrderProductUpdateType {
  PRICE = 'price',
  QUANTITY = 'quantity',
}

export enum OrderProductActionType {
  EDIT = 'Edit',
  DELETE = 'Delete',
  REMOVE = 'Remove',
}

export enum PromotionTypes {
  PRODUCT_DISCOUNT = 'product_discount',
  BUYXGETY = 'buy_x_get_y_free',
}

export enum PricingType {
  CUSTOMER = 'customer',
  CFA = 'cfa',
}

export enum InvoiceStatusEnum {
  PENDING = 'pending',
  PARTIAL = 'partial',
  PAID = 'paid',
  CANCELLED = 'cancelled',
}

export enum IssueStatusEnum {
  OPEN = 'open',
  CLOSED = 'closed',
}

export enum InvoiceInteractionStatus {
  SEEN = 'seen',
  ENGAGED = 'engaged',
  SENT = 'sent',
}

export enum PaymentStatusEnum {
  SENT = 'SNT',
  CONFIRMED = 'CNF',
  PAID = 'P',
  FAILED = 'F',
  CANCELLED = 'N',
  DEFAULT = '',
}

export enum PaymentDoctypeEnum {
  PAYMENT = 'PYMNT',
  CREDIT_NOTE = 'CN',
}

export enum PaymentModeEnum {
  CHEQUE = 'CHQ',
  DEMAND_DRAFT = 'DD',
  BANK_TRANSFER = 'BNTR',
  ONLINE = 'ONLINE',
  CASH = 'CASH',
  UPI = 'UPI',
  WALLET = 'WALLET',
  NET_BANKING = 'NET_BANKING',
  CREDIT_CARD = 'CREDIT_CARD',
  TRANSFER = 'TF',
  CREDIT_NOTE = 'CN',
}

export enum PaymentModeType {
  CHQ = 'Cheque',
  DD = 'Demand Draft',
  BNTR = 'Bank Transfer',
  CASH = 'Cash',
  UPI = 'UPI',
  CREDIT_CARD = 'Credit/Debit Card',
}

export enum PaymentFieldKeys {
  PAYMENT_MODE = 'paymentMode',
  PAYMENT_DATE = 'paymentDate',
  AMOUNT_PAID = 'amountPaid',
  PAYMENT_TIME = 'paymentTime',
  PAYMENT_REFERENCE_CODE = 'paymentRefCode',
  BANK_NAME = 'bankName',
  BANK_ACCOUNT_NUMBER = 'bankAccountNumber',
  NARRATION = 'narration',
  UPI_ID = 'upiId',
  INSTRUMENT_NUMBER = 'instrumentNumber',
  PAYMENT_TYPE = 'paymentType',
  BANK_REFERENCE = 'bankReference',
  CARD_NUMBER = 'cardNumber',
  CARD_TYPE = 'cardType',
  PAYMENT_PROVIDER = 'paymentProvider',
}

export type DiscountType = 'percent' | 'direct';
export type OrderDiscountLevel = 'item' | 'order';
export type SelectionModeType = 'single' | 'multiple';
