import { OrderLine } from '../orders';
import {
  MessageType,
  OrderImportSourceEnum,
  OrderStatusEnum,
  PnGcmMessageType,
} from '../helpers';

export interface MessageEnvelope {
  channel: string;
  message: MessagePayload;
  timetoken: string | number;
  messageType?: string | number;
  publisher?: string;
  uuid?: string;
  actions: MessageAction;
}

export interface MessageAction {
  [type: string]: {
    [value: string]: Array<{
      uuid: string;
      actionTimetoken: string | number;
    }>;
  };
}

interface ImageParameter {
  type: 'image';
  image: {
    link: string;
  };
}

interface TextParameter {
  type: 'text';
  text: string;
}

type Parameter = ImageParameter | TextParameter;

interface Component {
  parameters: Parameter[];
}

export interface TemplateFormat {
  name: string;
  components: {
    [componentName: string]: Component;
  };
}
export interface MessagePayload {
  status?: string;
  text?: string;
  /**
   * Channel Id.
   */
  cId: string;
  /**
   *  sender Id.
   */
  sId: string;
  /**
   *  message type.
   */
  type: MessageType;
  /**
   *  repliedFor.
   */
  rFor?: string;
  _id: string;
  inviteId?: string;
  media?: Media[];
  data?:
    | OrderMessage
    | ClaimMessage
    | DownloadMessage
    | MessageEnvelope
    | PriceListMessageItem[]
    | SchemeListMessageItem[]
    | File
    | any;
  /**
   *  Created At.
   */
  cAt: number;
  user?: UserData;
  /**
   *  Invite Id.
   */
  iId?: string;
  isInDB?: boolean;
  /**
   * channel Type.
   */
  chnType: string;
  /**
   *  version.
   */
  _v: number;
  /**
   *  Thread id.
   */
  thId?: string;
  /**
   *  SubType.
   */
  sType?: MessageType;
  /**
   *  storage status.
   */
  sSts?: string;
  system?: boolean;
  pn_gcm?: PnGcm;
  source?: string;
  template?: TemplateFormat;
  fileUrl?: string;
  isZoey?: boolean;
}

export interface Media {
  _id?: string;
  /**
   *  content Url.
   */
  cUrl?: string;
  /**
   *  local path.
   */
  path?: string;
  /**
   *  store status.
   */
  sSts?: string;

  mime?: string;
  /**
   *  content Type.
   */
  cntType: string;
  /**
   *  Is Loading.
   */
  isL?: boolean;

  size?: number;

  name: string;
  /**
   *  destination.
   */
  dstn?: string;

  /**
   *  channel Id.
   */
  cId?: string;
}

export interface OrderMessage {
  status: OrderStatusEnum;
  totalAmount?: string;
  netAmount: string;
  orderId: number;
  refOrderNumber: string;
  cfaId: string;
  orderType: OrderImportSourceEnum;
  inviteId: string;
  poFileId: string;
  ownerDetails: ErDetails;
  eventTimestamp?: string;
  userDetails: ErDetails;
  itemCount: number;
  whatsappToken: string;
  poNumber: string;
  whatsappPhoneNumberId: string;
  appId: string;
  erpOrderNumber?: string;
  orderValue: number;
  suggestedOrderNumber: null;
  principalWorkspaceId: string;
  orderSaving: number;
  generationType?: string;
  orderDate: string;
  totalWithTax?: number;
  tax?: number;
  orderLines?: OrderLine[];
  isModified?: boolean;
  userType?: string;
}

export interface PaymentMesssageInvoice {
  docNumber: string;
  id: string;
  invoiceDate: string;
  invoiceId?: string;
  status?: string;
  isReminder?: boolean;
}
export interface PaymentMessage {
  status: string;
  type?: string;
  date?: string;
  paymentTransactionId?: string;
  amountReceived?: number;
  bankTransactionId?: string;
  upiId?: string;
  upiTransactionId?: string;
  transactionDate?: string;
  totalAmount?: string;
  paymentDate?: string;
  paymentRefCode?: string;
  amount?: number;
  invoice?: PaymentMesssageInvoice[];
  note?: string;
}

export interface InvoiceMessage {
  status: string;
  invoiceId: string;
  refOrderNumber: string;
  invoiceDate: string;
  ownerDetails: ErDetails;
  whatsappPhoneNumberId: string;
  invoiceAmount: number;
  appId: string;
  dueDate: string;
  invoiceQuantity: number;
  userDetails: ErDetails;
  invoiceNumber: string;
  whatsappToken: string;
  orderDate: string;
  poFileId: string;
  inviteId: string;
  orderId: number;
  invoiceUrl: string;
  orderType: string;
  detailsLink: string;
}

export interface ErDetails {
  city: null | string;
  contentType: null | string;
  firstName: string;
  mobile: string;
  lastName: null | string;
  id: string;
  userType: null | string;
  address: null | string;
  subtitle: null | string;
  profilePic: null | string;
  email: string;
}

export interface ClaimMessage {
  status: string;
  taxAmount: number;
  profilePic: any;
  claimYear: string;
  nonClaimedActivityCount: number;
  claimId: string;
  claimCode: string;
  claimedActivityCount: number;
  principalWorkspaceId: string;
  invoiceRefNumber: any;
  claimLockTime: string;
  eventStatus: string;
  claimedAmount: number;
  totalAmount: number;
  claimActivityCount: number;
  claimMonth: string;
  claimSubmissionDate: any;
}

export interface DownloadMessage {
  downloadContentType: string;
  fileName: string;
  id: string;
  workspaceId: string;
}

export interface UserData {
  fName: string;
  mbl: string; // mobile Number
  lName: string;
  avatar?: UserAvatar;
  email: string;
  id: string;
}

export interface UserAvatar {
  mimeType: string;
  contentUrl: string;
  mediaID: string;
  localPath: string;
  isLoading: boolean;
  contentType: string;
  storageStatus: string;
}

export interface PnGcm {
  data: Data;
  android: Android;
}

interface Android {
  priority: string;
  importance: string;
}

interface Data {
  notification: Notification;
  eventDate: string;
  eventId: string;
  messageType: PnGcmMessageType;
  inviteId: string;
  customerName: string;
  addInfo: AddInfoChannelInfo | any;
}

export interface AddInfoChannelInfo {
  channelName: string;
  channelId: string;
  emojiId: string;
}

interface Notification {
  title: string;
  body: string;
}

export interface BatmanPriceEnquiry {
  hasPriceListEnquiry: boolean;
  productListForSelectedDivision: ProductListForSelectedDivision[];
  isBatmanFlow: boolean;
}

export interface ProductListForSelectedDivision {
  sku: string;
  minOrderQty: number;
  name: string;
}

export interface PriceListMessageItem {
  id: number;
  price: number;
  minOrderQty: number;
  taxCategory: string;
  sku: string;
  name: string;
  promotion: string;
  isActive: boolean;
}

export interface InvoiceListMessageItem {
  id: string;
  docNumber: string;
  dueDate: string;
  invoiceAmount: number;
}

export interface SchemeListMessageItem {
  id: number;
  pts: number;
  title: string;
  sku: string;
  minimumQty: number;
  maximumQty: number;
  discountPercentage: string | number;
  promotionType: string;
}

export interface ActionDrawer {
  open: boolean;
  type: ChatActionType | null;
  subType?: string;
  suggestions?: string[];
  timetoken?: string;
  entityId?: string;
  customerId?: string;
  isRedirectFromZoAI?: boolean;
  animations?: boolean;
  tab?: number;
  onClickNavigation?: () => void;
}

export interface BotMessage {
  type: string;
  intent?: string;
  conversation: { id: string };
  channelId: string;
  inviteId: string;
  workspaceId: string;
  text: string;
}

export enum ChatActionType {
  SEND_PRICES = 'Send Prices',
  SEND_SCHEMES = 'Send Schemes',
  SEND_ORDERS = 'Send Orders',
  SEND_INVOICES = 'Send Invoices',
  SEND_LEDGER = 'Send Ledger',
  SEND_CAMPAIGNS = 'Send Campaigns',
  SEND_PAYMENT_REQUEST = 'Send Payment Request',
  REVIEW_PAYMENT_INVOICE = 'Review Invoices',
  CREATE_INVOICE = 'Upload Invoice',
  CREATE_INVOICE_ACTION = 'Upload Invoice Action',
  VIEW_ORDER = 'View Order',
  VIEW_PAYMENT = 'View Payment',
  DETAILS = 'Details',
  SUMMARY = 'Summary',
  DOWNLOAD_INVOICE = 'Download Invoice',
  VIEW_INVOICE = 'View Invoice',
  PAYMENT_RECEIVED = 'Payment Received',
  PAYMENT_REJECTED = 'Payment Rejected',
  PRODUCT_DETAILS = 'Product Details',
  ACCEPT_CUSTOMER = 'Accept and create Customer',
  SEND_TEMPLATE = 'Send Template',
  NONE = 'None'
}
