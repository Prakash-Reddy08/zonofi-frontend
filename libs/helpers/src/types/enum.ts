export enum InputErrorType {
  ONLY_DIGITS_ALLOWED = 'ONLY_DIGITS_ALLOWED',
  NO_SPECIAL_CHARACTERS = 'NO_SPECIAL_CHARACTERS',
  VALID_MOBILE_NUMBER = 'VALID_MOBILE_NUMBER',
  VALUE_REQUIRED = 'VALUE_REQUIRED',
}

export enum InputKeyboardType {
  TEXT = 'default',
  NUMBER = 'numeric',
  EMAIL = 'email-address',
  PHONE = 'phone-pad',
}
export enum TxnStatus {
  CANCELLED = 'CANCELLED',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}
export enum PaymentMode {
  credit_card = 'credit_card',
  net_banking = 'net_banking',
  upi = 'upi',
  wallet = 'wallet',
  none = 'none',
}

export enum ErrorVariants {
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
}

export enum PaymentRequestStatusEnum {
  PENDING = 'P',
  FAILED = 'F',
  SUCCESS = 'S',
  CANCELLED = 'C',
}

export enum TransactionStatus {
  CANCELLED = 'CANCELLED',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

export enum OtpStatus {
  INCORRECT_OTP = 'INCORRECT OTP',
  WARNING_OTP = 'OTP ATTEMPTS',
  OTP_RESENT = 'OTP RESENT',
}
export enum RewardEntity {
  COINS = 'COINS',
  CASHBACK = 'CASHBACK',
}

export enum UrlParamKeys {
  PAYMENT_REQUEST_ID = 'paymentRequestId',
  PAYMENT_APP = 'app',
  ORDER_ID = 'order_id',
}

export enum PaymentMode {
  UPI = 'UPI',
  NET_BANKING = 'NB',
  CARD = 'CC',
  OTHERS = 'OTHERS',
  CHEQUE = 'CHQ',
  DEMAND_DRAFT = 'DD',
  BANK_TRANSFER = 'BNTR',
  ONLINE = 'ONLINE',
  CASH = 'CASH',
  WALLET = 'WALLET',
  CREDIT_CARD = 'CREDIT_CARD',
  TRANSFER = 'TF',
  CREDIT_NOTE = 'CN',
}

export enum SelectedUPIApp {
  GPAY = 'gpay',
  PHONEPE = 'phonepe',
  PAYTM = 'paytm',
  OTHERS = 'others',
}

export enum PaymentProvider {
  CASHFREE = 'CF',
  CFAUTOCOLLECT = 'CFAUTOCOLLECT',
}

export enum PaymentOptionsRoute {
  QR = 'qr',
  TIMER = 'timer',
}

export enum BrowserType {
  MOBILE = 'mobile',
  DESKTOP = 'desktop',
}

export enum PaymentMedium {
  CASH = 'CASH',
  CHEQUE = 'CHQ',
  ONLINE = 'ONLINE',
  UPI = 'UPI',
}

export enum SummaryCardType {
  CHECKIN = 'check-in',
  CASH = 'cash',
}

export enum InvoiceDetailsCardType {
  NOW = 'now',
  NEXT = 'next',
}

export enum FCButtonVariants {
  PLAIN = 'plain',
  GRADIENT = 'gradient',
}

export enum RecordPaymentInputFormKeys {
  AMOUNT = 'amount',
  CHQNUMBER = 'cheque-number',
  CHQDAY = 'cheque-day',
  BANK_BRANCH_NAME = 'bank-branch-name',
  NOTES = 'Notes',
}

export enum ManualTabs {
  CHQ = 'Cheque',
  CASH = 'Cash',
}

export enum AppType {
  ZONOFI = 'zonofi',
  FIELD_COLLECTION = 'fc',
  SELLER = 'seller',
}

export enum PaymentType {
  UPI = 'upi',
  BANK = 'bank',
}

export enum PaymentSource {
  FROM = 'from',
  TO = 'to',
}

export enum DayBookSummaryCardType {
  COLLECTION = 'collection',
  CHECKINS = 'check-ins',
  PENDINGINVOICE = 'pending-invoice',
}

export enum SellerButtonVariants {
  PLAIN = 'plain',
  GRADIENT = 'gradient',
}

export enum SellerCardVariants {
  ORDERS = 'orders',
  CLAIMS = 'claims',
}

export enum SellerCardBanner {
  SUCCESS = 'success',
  FAILURE = 'failure',
  OTHER = 'other',
}

export enum SellerCardFooter {
  NORMAL = 'normal',
  FAILURE = 'failure',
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

export enum OrderGenerationTypeEnum {
  REALTIME = 'REALTIME',
  SCHEDULED = 'SCHEDULED',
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
}

export enum FeedType {
  PAYMENT = 'payment',
  SETTLEMENT_INITIATED = 'settlement-initiated',
  ORDER = 'order',
  CLAIM = 'claim',
  CUSTOMER = 'customer',
  INVOICE = 'invoice',
}
export enum AvatarSizeVariants {
  SMALL = 'small',
  LARGE = 'large',
}
