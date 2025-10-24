import {
  OrderImportSourceEnum,
  OrderStatusEnum,
  PnGcmMessageType,
} from '../helpers';
import {
  ChatActionType,
  WidgetMessageEnvelope,
} from '@zonofi/simulator-common';

interface ImageParameter {
  type: 'image';
  image: {
    link: string;
  };
}

export interface Asset {
  filename: string;
  redirectUrl: string;
  sequenceNo: number;
  subType: string;
}

export interface Facet {
  createdAt: string;
  updatedAt: string;
  isPrivate: boolean;
  channelId: number;
  id: number;
  values: {
    createdAt: string;
    updatedAt: string;
    code: string;
    id: number;
    productVariantsCount: number;
    name: string;
    facetValue?: string;
    facetValueCode?: string;
  }[];
  facetValues?: {
    createdAt: string;
    updatedAt: string;
    code: string;
    id: number;
    productVariantsCount: number;
    name: string;
    facetValue?: string;
    facetValueCode?: string;
  }[];
  facetCode: string;
  name: string;
}

export interface OrderLine {
  id: number;
  assets?: Asset[];
  sku: string;
  skuName: string;
  description: string;
  unitPrice: number;
  productVariantId: number;
  quantity: number;
  divisionName: string;
  divisionId: string;
  linePrice: number;
  linePriceWithTax: number;
  discountedLinePrice: number;
  discountedLinePriceWithTax: number;
  proratedLinePrice: number;
  proratedLinePriceWithTax: number;
  suggestedValue: number;
  suggestedQuantity: number;
  changedValue: number;
  lineTax: string;
  uom: string;
  orderLineHistory: any[];
  productVariantAttribute: any;
  facets: Facet[];
  discountedUnitPriceWithTax: string;
  proratedUnitPriceWithTax: string;
  adjustments: {
    lineDiscount: number;
    promotionCode: string;
    promotionId: number;
  }[];
  erpOrderNumber: string;
}

export interface GroupMessageTimestampsProps {
  topMessageTimestamp: string;
  bottomMessageTimestamp: string;
}

interface TextParameter {
  type: 'text';
  text: string;
}

export interface ButtonParameter {
  type: 'payload';
  payload: string;
}

type Parameter = ImageParameter | TextParameter | ButtonParameter;

interface Component {
  index?: string;
  sub_type?: string;
  parameters: Parameter[];
}

export interface TemplateFormat {
  name: string;
  language?: string;
  components: {
    [componentName: string]: Component;
  };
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
  channelId?: string;
  msgEnvolope?: WidgetMessageEnvelope;
  campaignId?: string;
  orderStatus?: string;
  timestamp?: string | number;
  msgId?: string;
  orderText?: string;
  formAnswerId?: string;
}

export interface BotMessage {
  type: string;
  intent?: string;
  channelType?: string;
  conversation: { id: string };
  channelId: string;
  inviteId: string;
  workspaceId: string;
  text: string;
}

export interface PaymentActionMessage extends BotMessage {
  paymentId: string;
}
