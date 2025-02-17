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

export enum InputType {
  TEXT = 'text',
  CHECKBOX = 'checkbox',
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
  SUBMITTED = 'Submitted',
  DRAFT = 'Draft',
  DISPATCHED = 'Dispatched',
  DELIVERED = 'Delivered',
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
  MAYBELATERPRESSED = 'maybelaterpressed',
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

export enum AppName {
  PHARMCONNECT = 'pharmconnect',
  ZONO_DIGITAL = 'zono-digital',
  SALES_REP = 'sales-rep',
  SELLER = 'SELLER',
}

export enum InviteUserType {
  CFA = 'CFA',
  SALES = 'Sales',
  DISTRIBUTOR = 'distributor',
  PRINCIPAL = 'principal',
  CFA_LOWER = 'cfa',
  SALES_LOWER = 'sales',
}

export enum PromotionType {
  FREE_PRODUCT = 'buy_x_get_y_free',
  PRODUCT_DISCOUNT = 'product_discount',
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
  INVALID_FIRM_NAME = 'Please enter a valid Firm Name.',
  CUSTOMER_NAME = "Customer Name can't be empty.",
  CUSTOMER_VALID_NAME = 'Please enter a valid Customer Name.',
  CUSTOMER_CODE = "Customer Code can't be empty.",
  CUSTOMER_INVALID_CODE = 'Please enter a valid Customer Code.',
  PHONE_EMPTY = "Phone Number can't be empty.",
  PHONE_INVALID = 'Phone Number must contain 10 number.',
  GST_EMPTY = "GST Number can't be empty.",
  GST_INVALID = 'Please enter a valid GST Number.',
  DATE_INVALID = 'Please enter a valid date',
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

export enum AdminType {
  CUSTOMERADMIN = 'CUSTOMERADMIN',
  ADMIN = 'ADMIN',
}

export enum ProductCardType {
  ORDER = 'Order',
  CATALOGUE = 'Catalogue',
  CART = 'Cart',
  STOCK = 'Stock',
}

export enum AddProductToOrderModalType {
  ADD_PRODUCT = 'addProduct',
  REMAP_PRODUCT = 'remapProduct',
}

export enum DiscountType {
  PERCENT = 'percent',
  DIRECT = 'direct',
}

export enum OrderDiscountLevel {
  ITEM = 'item',
  ORDER = 'order',
}

export enum OrderEditActionType {
  PRICE = 'price',
  QUANTITY = 'quantity',
  DISCOUNT = 'discount',
  REMAP = 'remap',
}

export enum SharedIntentActionType {
  CREATE_ORDER = 'createOrder',
  UPLOAD_INVOICE = 'uploadInvoice',
  SEND_IMAGE = 'sendImage',
}

export const MODAL_TYPES = {
  ADD_CUSTOMER: 'addcustomer',
  CFA_DIVISION: 'cfadivision',
  TEAM_MEMBER: 'teammember',
  SELECT_MEMBER: 'selectmember',
  SEND_PRICE: 'sendPrice',
  SELECT_INSTRUCTION: 'selectInstruction',
};

export enum VisitActivity {
  CHECK_IN = 'Check In',
  ORDER = 'Order Placed',
  PAYMENT = 'Payment Collected',
}

export enum ThreadsTab {
  CUSTOMER = 0,
  ISSUE = 1,
  GROUP = 2,
  CHANNEL = 3,
}

export enum ProductAssetSubTypeEnum {
  FEATURED = 'featured',
  GALLERY = 'gallery',
  PROMOTION = 'promotion',
}

export const CampaignStatusDataMap = {
  ordered: 'Ordered',
  engaged: 'Engaged',
  MESSAGE_SENT: 'Sent',
  MESSAGE_SEEN: 'Impression',
  MESSAGE_DELIVERED: 'Impression',
  engagedCount: 'Engaged',
  orderedCount: 'Ordered',
};

export enum SuccessOrderType {
  CANCEL = 'cancel',
  CHECKOUT = 'checkout',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
}

export enum SearchType {
  TEXT = 'text',
  IMAGE = 'image',
  AUDIO = 'audio',
}

export enum UploadActionType {
  INVOICE = 'Invoice',
  DISPATCH = 'Dispatch',
}

export enum CheckoutModalType {
  NORMAL = 'normal',
  FORCE = 'force',
}

export enum ThreadsScreenTabs {
  Routes = 'Routes',
  Customers = 'Customers',
  Issues = 'Issues',
  Groups = 'Groups',
}

export enum LanguageCode {
  ENGLISH = 'en',
  HINDI = 'hi',
}
