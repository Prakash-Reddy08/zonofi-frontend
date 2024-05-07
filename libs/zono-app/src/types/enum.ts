export enum ListInputItemOptions {
  customers = 'customers',
  status = 'status',
  routes = 'Routes',
  products = 'products',
  teamMembers = 'teamMembers',
  schemeActiveStatus = 'status ',
  schemeType = 'Scheme Type',
  divisions = 'Divisions',
  headDivisions = 'Head Divisions',
  activeStatus = 'Status ',
  cfaStatus = 'CFA_Status',
  states = 'States',
  groups = 'Groups',
  customerStatus = 'Status',
  onboardingStatus = 'Onboarding Status',
  collections = 'Category',
  cfaInventory = 'CFA Inventory',
  stockLevel = 'Stock Level',
  cfa = 'CFAs',
  orderStatus = 'Order Status',
  invoice = 'Invoice',
  scheme = 'Scheme',
  cfaCustomers = 'Customers',
  importSources = 'Import Sources',
  returnStatus = 'Order Status ',
  returnType = 'Order Type',
  ledgerTransactionType = 'Transaction Type',
  invoiceStatus = 'Invoice Status',
}

export enum StringInputItemOptions {
  paymentId = 'paymentId',
  skuCode = 'SKU Code',
  customerCode = 'Customer Code',
  mobileNumber = 'Mobile Number',
  composition = 'Composition',
}

export enum BooleanInputItemOptions {
  PendingPayment = 'Include Pending Payment',
}

export enum ArithmeticOperatorInputOptions {
  outstandingPayment = 'outstandingPayment',
  pendingPayment = 'pendingPayment',
  paidAmount = 'paidAmount',
  receivedAmount = 'receivedAmount',
}

export enum Operator {
  less_than = 'lt',
  equal_to = 'eq',
  greater_than = 'gt',
}

export enum TransactionTypes {
  INVOICE = 'INV',
  PAYMENT = 'PYMNT',
  CREDIT_NOTE = 'CN',
  DEBIT_NOTE = 'DN',
}

export enum Status {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
}

export enum OrderStatusEnum {
  CONFIRMED = 'CONFIRMED',
  SUBMITTED_BY_SALES = 'SUBMITTEDBYSALES',
  SUBMITTED_BY_CFA = 'SUBMITTEDBYCFA',
  SUBMITTED_BY_CUSTOMER = 'SUBMITTEDBYCUSTOMER',
  SUBMITTED = 'SUBMITTED',
  ORDER_CREATED = 'ORDER_CREATED',
  ORDER_SUBMITTED = 'ORDER_SUBMITTED',
  APPROVED = 'APPROVED',
  APPROVED_BY_CFA = 'APPROVED BY CFA',
  REJECTED_BY_CFA = 'REJECTED_BY_CFA',
  PRODUCT_NOT_FOUND = 'PRODUCT_NOT_FOUND',
  TEMPLATE_NOT_FOUND = 'TEMPLATE_NOT_FOUND',
  TEMPLATE_NOT_AVAILABLE = 'TEMPLATE_NOT_AVAILABLE',
  WAITING_FOR_CONFIRMATION = 'WAITING_FOR_CONFIRMATION',
  TICKET_CREATED = 'TICKET CREATED',
  BILLED = 'BILLED',
  DISPATCHED = 'DISPATCHED',
  PARSING_FAILED = 'PARSING_FAILED',
  ADDING_ITEMS = 'AddingItems',
}

export enum LatestOrderCardEnum {
  UPLOAD = 'UPLOAD',
  MANUAL = 'MANUAL',
  EMAIL = 'E-MAIL',
}

export enum ReturnStatusEnum {
  APPROVED = 'APPROVED',
  SUBMITTED = 'SUBMITTED',
  DRAFT = 'DRAFT',
  INREVIEW = 'IN_REVIEW',
}

export enum SchemeTypes {
  BUYXGETY = 'buy_x_get_y_free',
  PRODUCTDISCOUNT = 'product_discount',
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

export enum CategoryEnum {
  NotExpired = 'NE',
  Expired = 'E',
}

export enum InputKeyboardType {
  TEXT = 'default',
  NUMBER = 'numeric',
  EMAIL = 'email-address',
  PHONE = 'phone-pad',
}

export enum InputErrorType {
  ONLY_DIGITS_ALLOWED = 'ONLY_DIGITS_ALLOWED',
  NO_SPECIAL_CHARACTERS = 'NO_SPECIAL_CHARACTERS',
  VALID_MOBILE_NUMBER = 'VALID_MOBILE_NUMBER',
  VALUE_REQUIRED = 'VALUE_REQUIRED',
}

export enum ImportSourceEnum {
  UPLOAD = 'upload',
  EMAIL = 'e-mail',
  WHATSAPP = 'whatsapp',
  MANUAL = 'manual',
  DTERP = 'dt-erp',
  SALES = 'SALES',
}

export enum OrderTypeSourceEnum {
  UPLOAD_ORDER = 'Upload Order',
  EMAIL_ORDER = 'Email Order',
  WHATSAPP_ORDER = 'WhatsApp Order',
  MANUAL_ORDER = 'Manual Order',
  SALESMAN_ORDER = 'Salesman Order',
}

export enum CartAction {
  add = 'add',
  remove = 'remove',
  delete = 'delete',
}

export enum PoFileTemplateStatus {
  PARSING_FAILED = 'PARSING_FAILED',
  TEMPLATE_NOT_AVAILABLE = 'TEMPLATE_NOT_AVAILABLE',
  MAPPED = 'MAPPED',
  ORDER_CREATED = 'ORDER_CREATED',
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
  DRAFT = 'Draft',
}

export enum ClaimStatus {
  APPROVED = 'APPROVED',
  CONFIRMED = 'Confirmed',
  INVOICE = 'Invoice',
  SUBMITTED_BY_CUSTOMER = 'SubmittedByCustomer',
  REJECTED = 'REJECTED',
  IN_REVIEW = 'IN_REVIEW',
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  CREDIT_NOTE_GENERATED = 'CREDIT_NOTE_GENERATED',
  ACKNOWLEDGED_BY_COMPANY = 'ACKNOWLEDGED_BY_COMPANY',
  ACKNOWLEDGED_BY_CFA = 'ACKNOWLEDGED_BY_CFA',
}

export enum InvoiceStatusEnum {
  PAYMENT_PENDING = 'P',
  CANCELLED = 'C',
  PAID = 'PD',
  PARTIALLY_PAID = 'PP',
  ALL_PAYMENTS = '',
  OVER_DUE = 'OD',
  UNPAID = 'UD',
}

export enum ErrorVariants {
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
  NEUTRAL = 'NEUTRAL',
}

export enum PrincipalListItemType {
  WORKSPACES = 'workspaces',
  INVITES = 'invites',
}

export enum AsyncStorageKeys {
  HIDEINTROSCREENS = 'hideIntroScreens',
  GUDIDEDTOURCOMPLETE = 'guidedTourComplete',
  GUIDEDTOURSKIPPED = 'guidedTourSkipped',
}

export enum EmitterKeys {
  PAGECHANGED = 'pageChange',
  ONLASTPAGECHANGE = 'onLastPageChange',
}

export enum AddToCartVariant {
  CART = 'cart',
  LIST = 'list',
  DETAILS = 'details',
}

export enum OrderVariants {
  PO = 'po',
  ORDERS = 'orders',
  RETURNS = 'returns',
  INVOICES = 'invoices',
}

export enum PartyType {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
}

export enum AppId {
  order = 'ORDAPP01',
  claim = 'CLMAPP01',
}

export enum NotificationPreference {
  IS_EMAIL = 'isEmail',
  IS_NATIVE = 'isNative',
  IS_WEB = 'isWeb',
  IS_SMS = 'isSms',
}

export enum LoggedInUserType {
  PRINCIPAL = 'principal',
  DISTRIBUTOR = 'distributor',
  CFA = 'cfa',
  SALES = 'sales',
}

export enum AppName {
  PHARMCONNECT = 'pharmconnect',
  ZONO_DIGITAL = 'zono-digital',
  SALES_REP = 'sales-rep',
}

export enum InviteUserType {
  CFA = 'CFA',
  SALES = 'Sales',
}

export enum PromotionType {
  FREE_PRODUCT = 'buy_x_get_y_free',
  PRODUCT_DISCOUNT = 'product_discount',
}

export enum CheckinModalType {
  HOME_SCREEN = 'home-screen-checkin',
  CUTOMER_SCREEN = 'cusotmer-screen-checkin',
}

export enum FirmDetailsFieldErrors {
  EMAIL_EMPTY = "Firm Email can't be empty.",
  INVALID_EMAIL = 'Please enter a valid email.',
  NAME_EMPTY = "Firm Name can't be empty.",
  INVALID_NAME = 'Please enter a valid name.',
  ADDRESS_EMPTY = "Address can't be empty.",
  INVALID_ADDRESS = 'Address must be 4 characters.',
  PINCODE_EMPTY = "Pincode can't be empty.",
  INVALID_PINCODE = 'Please enter a valid pincode.',
  CITY_EMPTY = "City can't be empty.",
  INVALID_CITY = 'Please enter a valid city name.',
  STATE_EMPTY = "State can't be empty.",
}

export enum FirmDetailsStatus {
  UPDATE_SUCCESS = 'Firm details updated successfully',
  UPDATE_FAILED = 'Firm details update failed',
}

export enum AccountDetailsFieldErrors {
  EMPTY_NAME = "Full Name can't be empty.",
}

export enum AccountDetailsStatus {
  UPDATE_SUCCESS = 'User details updated successfully',
  UPDATE_FAILED = 'User details update failed',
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