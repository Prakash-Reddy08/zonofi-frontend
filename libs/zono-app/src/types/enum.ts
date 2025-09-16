export enum AndroidPermission {
  CAMERA = 'android.permission.CAMERA',
  WRITE_EXTERNAL_STORAGE = 'android.permission.WRITE_EXTERNAL_STORAGE',
  READ_EXTERNAL_STORAGE = 'android.permission.READ_EXTERNAL_STORAGE',
}

export enum PermissionStatus {
  GRANTED = 'granted',
  DENIED = 'denied',
  NEVER_ASK = 'never_ask_again',
}

export enum Encoding {
  UTF = 'utf8',
  ASCII = 'ascii',
  BASE_64 = 'base64',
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

export enum SchemeTypes {
  BUYXGETY = 'buy_x_get_y_free',
  PRODUCTDISCOUNT = 'product_discount',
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

export enum AsyncStorageKeys {
  HIDEINTROSCREENS = 'hideIntroScreens',
  GUDIDEDTOURCOMPLETE = 'guidedTourComplete',
  GUIDEDTOURSKIPPED = 'guidedTourSkipped',
  MAYBELATERPRESSED = 'maybelaterpressed',
  APPLANGUAGE = 'appLanguage',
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
  zoai = 'zo-ai',
}

export enum NotificationPreference {
  IS_EMAIL = 'isEmail',
  IS_NATIVE = 'isNative',
  IS_WEB = 'isWeb',
  IS_SMS = 'isSms',
  IS_WHATSAPP = 'isWhatsappNotificationEnabled',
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

export enum ProductAssetSubTypeEnum {
  FEATURED = 'featured',
  GALLERY = 'gallery',
  PROMOTION = 'promotion',
}

export const CampaignStatusDataMap = {
  ERROR: 'Failed',
  SENT: 'Sent',
  IMPRESSIONS: 'Impression',
  ordered: 'Ordered',
  engaged: 'Engaged',
  MESSAGE_SENT: 'Sent',
  MESSAGE_SEEN: 'Impression',
  MESSAGE_DELIVERED: 'Impression',
  ENGAGED: 'Engaged',
  ORDERED: 'Ordered',
  engagedCount: 'Engaged',
  orderedCount: 'Ordered',
};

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
  Conversations = 'Conversations',
  Customers = 'Customers',
  Groups = 'Groups',
}

export enum LanguageCode {
  ENGLISH = 'en',
  HINDI = 'hi',
}

export enum CartSearchModalType {
  SEARCH = 'search',
  REMAP = 'remap',
  REPLACE = 'replace',
}

export enum RemapProductType {
  REMAP = 'remap',
  REPLACE = 'replace',
}

export enum FirmDetailsErrorKeys {
  GST_IN = 'gstin',
  COMPANY_NAME = 'companyName',
  SPACE_NAME = 'spaceName',
  COMPANY_EMAIL = 'companyEmail',
  COMPANY_PHONE = 'companyPhone',
  COMPANY_PHONE1 = 'companyPhone1',
  COMPANY_PHONE2 = 'companyPhone2',
  POST_CODE = 'postcode',
  CUSTOMER_DETAILCODE = 'customerCode',
  CSTNUMBER = 'cstnumber',
  DLNUMBER = 'dlNumber',
  DLEXPIRY = 'dlExpiry',
  ADDRESS = 'address',
  ADDRESS1 = 'address1',
  ADDRESS2 = 'address2',
  CITY = 'city',
  STATE = 'state',
  SHIPPING_POST = 'shippingPostcode',
  SHIPPING_CITY = 'shippingCity',
}

export enum PaymentTabOptions {
  REQUEST = 0,
  INVOICE = 1,
}

export enum CampaignTabOptions {
  CUSTOMERS = 0,
  PRODUCTS = 1,
  DETAILS = 2,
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

export enum CampaignActionsKeys {
  EDIT_TEMPLATE = 'Edit Template',
  CAMPAIGN = 'Campaign',
  PRODUCTS = 'Products',
  CUSTOMERS = 'Customers',
  REVIEW = 'Review',
}

export enum MediaReferenceType {
  DOC = 'doc',
  WHATSAPP = 'whatsapp',
  IMAGE = 'image',
}

export enum CampaignTabEnums {
  ANALYTICS = 'analytics',
  STATS = 'stats',
  AUDIENCE = 'audience',
  PRODUCTS = 'products',
}
