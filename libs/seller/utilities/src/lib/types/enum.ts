export enum SellerButtonVariants {
  PLAIN = 'plain',
  GRADIENT = 'gradient',
}

export enum StatusVariants {
  ERROR = 'error',
  SUCCESS = 'success',
  WARNING = 'warning',
  WAITING = 'waiting',
  SUCCESSFUL = 'successful',
  CANCELLED = 'Cancelled',
  FAILED = 'Failed',
  NEUTRAL = 'neutral',
}

export enum MessageType {
  TIMELINE = 'TMLN',
  TEXT_MESSAGE = '',
  CHANNEL_MEMBER_CREATED = 'CLMC',
  CHANNEL_MEMBER_ADDED = 'CLMA',
  CHANNEL_MEMBER_REMOVED = 'CLMR',
  CHANNEL_MEMBER_UPDATED = 'CLMU',
  WORK_SPACE_MEMBER_UPDATED = 'WSMU',
  WORK_SPACE_INVITE_SENT = 'WSIS',
  WORK_SPACE_MEMBER_REMOVED = 'WSMR',
  CUSTOMER_EVENT = 'customer',
  INVOICE_EVENT = 'invoice',
  ORDER_EVENT = 'order',
  PAYMENT_EVENT = 'payment',
  CLAIM_EVENT = 'claim',
  LEDGER_EVENT = 'ledger',
  SETTLEMENT_EVENT = 'settlement',
}

export enum MessageStorageStatus {
  DELETE_VER1 = 'DEL1',
  DELETE_VER2 = 'DEL2',
}
export enum DueCustomerSegments {
  MORETHAN21 = '>21',
  BETWEEN15AND21 = '15-21',
  BETWEEN8AND15 = '8-14',
  BETWEEN1AND7 = '1-7',
}

export enum PaymentRequestStatusEnum {
  PENDING = 'P',
  FAILED = 'F',
  SUCCESS = 'S',
  CANCELLED = 'C',
}

export enum PaymentMode {
  credit_card = 'credit_card',
  net_banking = 'net_banking',
  upi = 'upi',
  wallet = 'wallet',
  none = 'none',
  cash = 'cash',
  cheque = 'chq',
  CHEQUE = 'Cheque',
}
export enum ErrorVariants {
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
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
}
export enum OrderVariants {
  ACTIVE = 'active',
  CANCEL = 'cancel',
  MODIFIED = 'modified',
  CONFIRMED = 'confirmed',
  BILLED = 'billed',
  WAITING = 'waiting',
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

export enum CollectionListVariants {
  OUTSTANDING = 'D',
  OVERDUE = 'OD',
  ALL = 'all',
}

export enum FormKeys {
  CashForm = 'CashForm',
  ChequeForm = 'ChequeForm',
}

export enum AvatarSizeVariants {
  SMALL = 'small',
  LARGE = 'large',
}

export enum PaymentModeVariants {
  CASH = 'CASH',
  CHEQUE = 'CHQ',
  WALLET = 'WALLET',
  ONLINE = 'ONLINE',
  DD = 'DD',
  BANKTRANSFER = 'BNTR',
  UPI = 'UPI',
  NETBANKING = 'NET_BANKING',
  CARD = 'CARD',
  CREDITCARD = 'CREDIT_CARD',
  CN = 'CN',
}

export enum PaymentStatus {
  SUCCESSFUL = 'P',
  PENDING = 'C',
  UNSUCCESSFUL = 'F',
  CANCELLED = 'N',
  SETTLED = 'SS',
  SETTLMENT_INITIATED = 'SSI',
}

export enum NotificationChannelIds {
  TIMELINE = 'TIMELINE',
  CHATMESSAGES = 'CHATSANDMESSAGES',
  INSIGHTS = 'GRAPHSANDINSIGHTS',
  PROMOTIONAL = 'MARKETINGANDPROMOTIONAL',
}
