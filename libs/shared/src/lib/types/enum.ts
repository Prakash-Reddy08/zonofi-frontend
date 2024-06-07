export enum NotificationTypeEnum {
  REMINDER = 'REMINDER',
  TRANSACTION = 'TRANSACTION',
  CUSTOMERTHREAD = 'CUSTOMERTHREAD',
  TEXT = 'TEXT',

  WAPPGROUPSYNCED = 'WAPPGROUPSYNCED',
}

export enum ThreadTypesEnum {
  Thread = 'TH',
  IssueThread = 'THT',
  SingleThread = 'THS',
  GroupThread = 'THG',
}
export enum FCButtonVariants {
  PLAIN = 'plain',
  GRADIENT = 'gradient',
}
export enum ChannelAccessType {
  Private = 'PVT',
  Public = 'ALL',
}
export enum PnGcmMessageType {
  TIMELINE = 'TMLN',
  TEXT_MESSAGE = '',
  CHANNEL_MEMBER_CREATED = 'CLMC',
  CHANNEL_MEMBER_ADDED = 'CLMA',
  CHANNEL_MEMBER_REMOVED = 'CLMR',
  CHANNEL_MEMBER_UPDATED = 'CLMU',
  WORK_SPACE_MEMBER_UPDATED = 'WSMU',
  WORK_SPACE_INVITE_SENT = 'WSIS',
  WORK_SPACE_MEMBER_REMOVED = 'WSMR',
  TEXT = 'TEXT',
}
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
  ONLINE_WALLET = 'APP',
  CREDIT_CARD = 'CC',
  DEBIT_CARD = 'DC',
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

export enum AvatarSizeVariants {
  SMALL = 'small',
  LARGE = 'large',
}
export enum StatusVariants {
  ERROR = 'error',
  SUCCESS = 'success',
  WARNING = 'warning',
  WAITING = 'waiting',
  NEUTRAL = 'neutral',
}
export enum SellerButtonVariants {
  PLAIN = 'plain',
  GRADIENT = 'gradient',
}

export enum UserCreationInfoFormKeys {
  NAME = 'name',
  EMAIL = 'email',
}

export enum SearchBarVariants {
  CANCEL = 'oncancel',
  NOTCANCEL = 'notcancel',
}

export enum KYCStatus {
  INIT = 'INIT',
  PAN = 'PAN',
  AADHAR = 'AADHAR',
  BANK = 'BANK',
  SUBMIT = 'SUBMIT',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum KYCStepStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum TeamInviteStatus {
  ACCEPTED = 'A',
  PENDING = 'P',
  NOTINVITED = 'N',
}

export enum DevicePlatform {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  WEB = 'WEB',
}

export enum AppName {
  SELLER = 'SELLER',
  FIELD_COLLECT = 'FIELD_COLLECT',
  ZONO_MONEY = 'ZONO_MONEY',
}

export enum CheckOutType {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
}

export enum OrderStatus {
  PAYMENT_AUTHORIZED = 'PaymentAuthorized',
  MODIFYING = 'Modifying',
  CANCELLED = 'Cancelled',
  CONFIRMED = 'Confirmed',
  BILLED = 'Billed',
  WAITING_FOR_CONFIRMATION = 'WaitingForCNF',
}

export enum SchemeActionButtons {
  RULEINFO = 'rule info',
  CONDITIONS = 'conditions',
  ACTIONS = 'actions',
  CONTENT = 'content',
}

export enum SchemeTypes {
  BUYXGETY = 'buy_x_get_y_free',
  PRODUCTDISCOUNT = 'products_percentage_discount',
}

export enum RouteType {
  SALES = 'S',
  PRINCIPAL = 'P',
  COMMUNICATION = 'C',
}

export enum SelectedTabEnum {
  ORDERS = 'ORDERS',
  INVOICES = 'INVOICES',
  PAYMENTS = 'PAYMENTS',
  MEDIA_LINKS_DOCS = 'MEDIA LINKS DOCS',
  STARED_MESSAGES = 'STARED MESSAGES',
  DETAILS = 'detais',
}

export const UploadInvoiceKeyMapper = [
  {
    key: 'Mobile Number',
    value: 'phoneNumber',
  },
  {
    key: 'Customer Name',
    value: 'customerName',
  },
  {
    key: 'Invoice Number',
    value: 'refInvoiceNumber',
  },
  {
    key: 'Due Date of Payment',
    value: 'dueDate',
  },
  {
    key: 'Invoice Amount',
    value: 'invoiceAmount',
  },
  {
    key: 'Invoice_Date',
    value: 'invoiceDate',
  },
  {
    key: 'Invoice_Status',
    value: 'invoiceStatus',
  },
];

export const PaymentTypes = [
  {
    key: 'OFLN',
    value: 'Offline',
  },
  {
    key: 'ONLN',
    value: 'Online',
  },
];

export const taxOptions = [
  {
    label: 'GST-28',
    value: 'GST-28',
  },
  {
    label: 'GST-12',
    value: 'GST-12',
  },
  {
    label: 'GST-5',
    value: 'GST-5',
  },
  {
    label: 'GST-18',
    value: 'GST-18',
  },
  {
    label: 'GST-0',
    value: 'GST-0',
  },
];

export const expiryBeforeAfterOptions = [
  {
    label: 'Before',
    value: 'Before',
  },
  {
    label: 'After',
    value: 'After',
  },
];

export const periodOptions = [
  {
    label: '1 Months',
    value: '1 Months',
  },
  {
    label: '2 Months',
    value: '2 Months',
  },
  {
    label: '3 Months',
    value: '3 Months',
  },
  {
    label: '6 Months',
    value: '6 Months',
  },
  {
    label: '9 Months',
    value: '9 Months',
  },
  {
    label: '12 Months',
    value: '12 Months',
  },
  {
    label: '15 Months',
    value: '15 Months',
  },
  {
    label: '18 Months',
    value: '18 Months',
  },
];

export const uomOptions = [
  {
    label: 'DZ',
    value: 'DZ',
  },
  {
    label: 'PC',
    value: 'PC',
  },
  {
    label: 'CSE',
    value: 'CSE',
  },
  {
    label: 'KG',
    value: 'KG',
  },
  {
    label: 'GM',
    value: 'GM',
  },
  {
    label: 'M',
    value: 'M',
  },
  {
    label: 'CM',
    value: 'CM',
  },
  {
    label: 'PU',
    value: 'PU',
  },
  {
    label: 'PCK',
    value: 'PCK',
  },
  {
    label: 'PH',
    value: 'PH',
  },
  {
    label: 'STR',
    value: 'STR',
  },
  {
    label: 'VLS',
    value: 'VLS',
  },
  {
    label: 'BTL',
    value: 'BTL',
  },
  {
    label: 'LTR',
    value: 'LTR',
  },
];

export enum Environment {
  SELLERQA = 'QA',
  SELLERPROD = 'production',
  PHARM_CONNECT = 'PHARM_CONNECT',
  ZONO_DIGITAL = 'zono-digital',
}

export enum OrderStatusEnum {
  CREATED = 'OrderCreated',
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
  SUBMITTED_BY_CFA = 'SubmittedByCFA',
  SUBMITTED_BY_CUSTOMER = 'SubmittedByCustomer',
  SUBMITTED = 'SUBMITTED',
  ORDER_CREATED = 'ORDER_CREATED',
  ORDER_SUBMITTED = 'ORDER_SUBMITTED',
  MAPPED = 'MAPPED',
  RE_MAPPED = 'RE_MAPPED',
  UNMAPPED = 'UNMAPPED',
  APPROVED = 'Approved',
  APPROVED_BY_CFA = 'APPROVED BY CFA',
  REJECTED_BY_CFA = 'REJECTED_BY_CFA',
  PRODUCT_NOT_Found = 'PRODUCT_NOT_FOUND',
  TEMPLATE_NOT_FOUND = 'TEMPLATE_NOT_FOUND',
  TEMPLATE_NOT_AVAILABLE = 'TEMPLATE_NOT_AVAILABLE',
  WAITING_FOR_CONFIRMATION_ = 'WAITING_FOR_CONFIRMATION',
  TICKET_CREATED = 'TICKET CREATED',
  TICKET_RESOLVED = 'TICKET RESOLVED',
  BILLED_ = 'BILLED',
  DISPATCHED = 'DISPATCHED',
  PARSING_FAILED = 'PARSING_FAILED',
  MAPPING_FAILED = 'MAPPING_FAILED',
  DRAFT = 'DRAFT',
  SUBMITTEDBYCUSTOMER = 'SUBMITTEDBYCUSTOMER',
  SUBMITTED_2 = 'Submitted',
}

export const BeforeConfirmedOrderStatuses = [
  OrderStatusEnum.CREATED,
  OrderStatusEnum.SUBMITTED,
  OrderStatusEnum.SUBMITTEDBYCUSTOMER,
  OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
  OrderStatusEnum.ADDING_ITEMS,
  OrderStatusEnum.DRAFT,
  OrderStatusEnum.SUBMITTED_BY_CFA,
  OrderStatusEnum.SUBMITTED_2,
];

export enum ReturnStatusEnum {
  APPROVED = 'APPROVED',
  SUBMITTED = 'SUBMITTED',
  DRAFT = 'DRAFT',
  INREVIEW = 'IN_REVIEW',
}

export enum HeadDivisionsEnum {
  MEDICINE = 'Medicine',
  SKIN_CARE = 'Skin Care',
  TREATMENTS = 'Treatments',
  FITNESS = 'Fitness',
  SURGICAL = 'Surgical',
  COVID = 'Covid',
  MOM_AND_BABY = 'Mom & Baby',
  AYURVEDIC = 'Ayurvedic',
}

export enum OrderImportSourceEnum {
  UPLOAD = `upload`,
  EMAIL = 'e-mail',
  MANUAL = 'manual',
  DTERP = 'dt-erp',
  WHATSAPP = 'whatsapp',
}

export enum ReturnsTooltipTagsEnum {
  TEMPLATE_NOT_FOUND = 'TEMPLATE NOT FOUND',
  TICKET_CREATED = 'TICKET CREATED',
  REJECTED = 'REJECTED',
  ACCEPTED = 'ACCEPTED',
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

export enum CategoryEnum {
  NotExpired = 'NE',
  Expired = 'E',
}

export enum NotExpiredReturnType {
  NotSold = 'NS',
  IncorrectProduct = 'IP',
  NotReceived = 'NR',
  PurchaseReturn = 'PR',
  Damaged = 'D',
  NearExpiry = 'NE',
  RejectedByPolicy = 'RBP',
}

export enum ReturnTypeEnum {
  PurchaseReturn = 'PR',
  NearExpiry = 'NE',
  IncorrectProduct = 'IP',
  RejectedByPolicy = 'RBP',
  NotSold = 'NS',
  NotReceived = 'NR',
  Damaged = 'D',
  NonDamaged = 'ND',
}

export enum ExpiredReturnType {
  IncorrectProduct = 'IP',
  RejectedByPolicy = 'RBP',
  // NotSold = 'NS',
  NotReceived = 'NR',
  Damaged = 'D',
  // NonDamaged = 'ND',
  NearExpiry = 'NE',
  PurchaseReturn = 'PR',
}

export enum AllReturnTypes {
  IncorrectProduct = 'IP',
  RejectedByPolicy = 'RBP',
  NotSold = 'NS',
  NotReceived = 'NR',
  Damaged = 'D',
  NonDamaged = 'ND',
  PurchaseReturn = 'PR',
  NearExpiry = 'NE',
}

export enum ReturnOrderLineStatusEnum {
  Accepted = 'ACCEPTED',
  Rejected = 'REJECTED',
}

export enum ModalType {
  NATIVE = 'Native',
  MUI = 'Mui',
}

export enum MessageType {
  TEXT = 'text',
  MEDIA = 'media',
  FORWARD = 'forward',
  ISSUE = 'issue',
  ORDER = 'order',
  PRICE_LIST = 'priceList',
  INVOICE_LIST = 'invoiceList',
  SCHEME_LIST = 'schemeList',
  PAYMENT = 'payment',
  INVOICE = 'invoice',
  REQUIREMENT = 'requirement',
  CUSTOMER_NOT_FOUND = 'customerNotFound',
  WHATSAPP_TEMPLATE = 'waCustomTemplate',
  ZOEY_ORDER_REPORT = 'orderReport',
  ZOEY_INVOICE_REPORT = 'invoiceReport',
}

export enum AppId {
  order = 'ORDAPP01',
  claim = 'CLMAPP01',
  ledger = 'LERAPP01',
  product = 'PRODUCTAPP',
  scheme = 'SCHEMEAPP',
}

export enum ChannelDetailsTabs {
  ABOUT = 'about',
  MEDIA = 'media',
  MEMBERS = 'members',
}

export enum AssignAction {
  TO_CUSTOMER = 'AssignTeamMemberToCustomer',
  TO_TEAM_MEMBER = 'AssignCustomerToTeamMember',
}

export enum MultiToastType {
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export enum ChatActionType {
  SEND_PRICES = 'Send Prices',
  SEND_SCHEMES = 'Send Schemes',
  SEND_ORDERS = 'Send Orders',
  SEND_INVOICES = 'Send Invoices',
  SEND_LEDGER = 'Send Ledger',
  SEND_PAYMENT_REQUEST = 'Send Payment Request',
  REVIEW_PAYMENT_INVOICE = 'Review Invoices',
  CREATE_INVOICE = 'Upload Invoice',
  VIEW_ORDER = 'View Order',
  DOWNLOAD_INVOICE = 'Download Invoice',
  VIEW_INVOICE = 'View Invoice',
  PAYMENT_RECEIVED = 'Payment Received',
  PAYMENT_REJECTED = 'Payment Rejected',
  PRODUCT_DETAILS = 'Product Details',
  ACCEPT_CUSTOMER = 'Accept and create Customer',
  SEND_TEMPLATE = 'Send Template',
}

export enum ZoeyMessageType {
  TEXT = 'text',
  CUSTOM_COMPONENT = 'any',
  PAYMENT_REQUEST_REMINDER = 'payment_request_reminder',
  CONFIRM_ORDER_REMINDER = 'confirm_order_reminder',
  CREATE_INVOICE_REMINDER = 'create_invoice_reminder',
  COMPLETE_ORDER_REMINDER = 'complete_order_reminder',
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
  Upi = 'UPI',
  Wallet = 'Wallet',
  NetBanking = 'Net Banking',
  creditCard = 'Credit Card',
  CreditNote = 'Credit Note',
}

export enum PaymentStatusCode {
  PAID = 'P',
  SENT = 'SNT',
  FAILED = 'F',
  CREATED = 'C',
  CONFIRMED = 'CNF',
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
